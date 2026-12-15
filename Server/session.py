"""Run only in the team's private SSH account, from ~/so101-lab.

'verify' and 'status' do not train. 'submit' checks the teacher's preset,
starts one process with a unique job directory and never retries a POST.
"""
from pathlib import Path
import fcntl
import hashlib
import json
import math
import os
import re
import subprocess
import sys
import time

BASE = Path(__file__).resolve().parent


def put(path, record):
    tmp = path.with_suffix(".new")
    tmp.write_text(json.dumps(record, indent=2, allow_nan=False))
    tmp.replace(path)


def sha(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def verify(data, fingerprint):
    if sha(data / "manifest.json") != fingerprint:
        raise ValueError("Wrong manifest")
    manifest = json.loads((data / "manifest.json").read_text())
    files = {p.relative_to(data).as_posix(): sha(p) for p in data.rglob("*")
             if p.is_file() and p != data / "manifest.json"}
    if not files or files != manifest["files"] or len(set(manifest["takes"].values())) != 50:
        raise ValueError("Incomplete or changed dataset")
    info = json.loads((data / "meta/info.json").read_text())
    if info["total_episodes"] != 50 or info["fps"] != 30 or info["robot_type"] != "so101_follower":
        raise ValueError("The class requires 50 SO-101 demonstrations at 30 Hz")
    return info


def preset():
    p = json.loads((BASE / "class.json").read_text())
    for field in ("batch_size", "chunk_size", "max_seconds", "steps", "seed"):
        if type(p.get(field)) is not int or p[field] <= 0:
            raise ValueError("Instructor must set the class preset first")
    if not (0 < p["learning_rate"] < 1 and p["chunk_size"] <= 100):
        raise ValueError("Invalid training preset")
    return p


def train(job, work, data, cfg, info):
    """A short explicit LeRobot ACT training loop. Keep future actions out of inference."""
    import torch
    import policy
    from lerobot.datasets.lerobot_dataset import LeRobotDataset
    from torch.utils.data import DataLoader
    if not torch.cuda.is_available() or "4090" not in torch.cuda.get_device_name(0):
        raise RuntimeError("The assigned RTX 4090 is unavailable")
    torch.manual_seed(cfg["seed"])
    k = cfg["chunk_size"]
    # Read one observation now, with up to k future targets from this same episode.
    times = [i / info["fps"] for i in range(k)]
    dataset = LeRobotDataset("workshop/so101", root=data, video_backend="pyav",
                             delta_timestamps={"action": times})
    stats = policy.statistics(dataset.meta)
    batches = DataLoader(dataset, batch_size=cfg["batch_size"], shuffle=True, num_workers=2,
                         persistent_workers=True, pin_memory=True)
    model = policy.build("cuda", k, pretrained=True).train()
    optimizer = torch.optim.AdamW(model.parameters(), lr=cfg["learning_rate"], weight_decay=1e-4)
    steps = 0
    started = time.monotonic()
    while steps < cfg["steps"] and time.monotonic() - started < cfg["max_seconds"]:
        for batch in batches:
            if steps >= cfg["steps"] or time.monotonic() - started >= cfg["max_seconds"]:
                break
            # Observe, predict, compare, improve. LeRobot masks padded chunk targets.
            x = policy.prepare(batch, stats, "cuda", training=True)
            loss, terms = model(x)
            if not torch.isfinite(loss):
                raise RuntimeError("Loss is not finite")
            optimizer.zero_grad(set_to_none=True)
            loss.backward()
            torch.nn.utils.clip_grad_norm_(model.parameters(), 10, error_if_nonfinite=True)
            optimizer.step()
            steps += 1
            if steps == 1 or steps % 25 == 0:
                event = dict(job=job, status="training", steps=steps, loss=loss.item(),
                             l1=terms["l1_loss"], seconds=round(time.monotonic()-started, 2))
                put(work / "status.json", event)
                with (work / "loss.jsonl").open("a") as log:
                    print(json.dumps(event), file=log)
    if not steps:
        raise RuntimeError("No completed update")
    torch.cuda.synchronize()
    record = dict(job=job, steps=steps, chunk_size=k, gpu=torch.cuda.get_device_name(0),
                  training_seconds=round(time.monotonic()-started, 3),
                  joints=info["features"]["action"]["names"], preset=cfg,
                  reached_steps=steps == cfg["steps"], dataset_sha256=sha(data / "manifest.json"))
    put(work / "status.json", dict(status="saving", **record))
    staging = work / "partial"
    policy.save(model, staging, stats, record)
    # Reopen from disk before claiming completion. No optimizer state is exported.
    saved, scaling, _ = policy.load(staging)
    policy.predict(saved, scaling, {key: batch[key][:1] for key in (policy.CAMERA, policy.STATE)})
    hashes = {p.name: sha(p) for p in staging.iterdir() if p.is_file()}
    put(staging / "checksums.json", hashes)
    staging.rename(work / "model")
    put(work / "status.json", dict(status="saved", **record))


def main(action, job, fingerprint, approved=None):
    os.umask(0o077)
    if not re.fullmatch(r"team0[1-6]-[0-9a-f]{16}", job) or not re.fullmatch(r"[0-9a-f]{64}", fingerprint):
        raise ValueError("Invalid job reference")
    work = BASE / "runs" / job
    data = work / "dataset"
    status = work / "status.json"
    if action == "status":
        event = json.loads(status.read_text())
        if event["status"] in {"starting", "training", "saving"} and (work / "pid").exists():
            try:
                os.kill(int((work / "pid").read_text()), 0)
            except ProcessLookupError:
                event["status"] = "interrupted"
        print(json.dumps(event))
        return
    if action == "worker":
        try:
            with (BASE / "gpu.lock").open("a") as lock:
                fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
                cfg = json.loads((work / "preset.json").read_text())
                train(job, work, data, cfg, verify(data, fingerprint))
        except BaseException as error:
            put(status, dict(job=job, status="failed", reason=str(error)[:300]))
            raise
        return
    verify(data, fingerprint)
    if action == "verify":
        print(json.dumps(dict(job=job, manifest=fingerprint, episodes=50)))
    elif action == "preview":
        print(json.dumps({"settings": preset(), "sha": sha(BASE / "class.json")}))
    elif action == "submit":
        cfg = preset()
        if sha(BASE / "class.json") != approved:
            raise ValueError("Training preset changed. Review again.")
        # Exclusive creation prevents a duplicate run after network interruptions.
        with (work / "preset.json").open("x") as f:
            json.dump(cfg, f)
        put(status, dict(job=job, status="starting"))
        with (work / "worker.log").open("w") as log:
            proc = subprocess.Popen([sys.executable, __file__, "worker", job, fingerprint],
                                    cwd=BASE, start_new_session=True, stdin=subprocess.DEVNULL,
                                    stdout=log, stderr=subprocess.STDOUT)
        (work / "pid").write_text(str(proc.pid))
        print(job)
    else:
        raise ValueError("Unknown operation")


if __name__ == "__main__":
    main(*sys.argv[1:])
