"""A thin OpenSSH client. Use an assigned alias, never a class password or key file."""
from pathlib import Path
import json
import re
import shutil
import subprocess
import time

from .main import confirm, digest, read, require, station, write
from .data import indices, take

SSH = ["-o", "BatchMode=yes", "-o", "StrictHostKeyChecking=yes", "-o", "ConnectTimeout=12"]


def link(folder, team):
    alias = station().get("ssh_alias")
    require(alias and re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]*", alias), "Ask the TA for your SSH alias.")
    require(shutil.which("ssh") and shutil.which("scp"), "The station needs OpenSSH client tools.")
    selected = read(folder / "export.json")
    dataset_id, fingerprint = selected["id"], selected["manifest"]
    require(re.fullmatch("[0-9a-f]{16}", dataset_id) and re.fullmatch("[0-9a-f]{64}", fingerprint),
            "Invalid export record.")
    return alias, team + "-" + dataset_id, fingerprint


def ssh(host, command):
    return subprocess.check_output(["ssh", *SSH, host, command], text=True).strip()


def run(cmd, name, folder):
    host, job, fingerprint = link(folder, name)
    remote = f"so101-lab/runs/{job}"
    root = folder / "exports" / job.split("-")[1]
    print("Assigned host:", host, "  Job:", job)

    def call(action, extra=""):
        return ssh(host, f"cd so101-lab && .venv/bin/python session.py {action} {job} {fingerprint} {extra}")

    if cmd == "upload_dataset":
        require(digest(root / "manifest.json") == fingerprint, "The frozen manifest changed.")
        manifest = read(root / "manifest.json")
        require(manifest["takes"] == {str(i): digest(take(folder, i)) for i in indices(folder)},
                "Selection changed. Inspect and export again.")
        require(not any(p.is_symlink() for p in root.rglob("*")), "Unexpected link inside export.")
        files = {p.relative_to(root).as_posix(): digest(p) for p in root.rglob("*")
                 if p.is_file() and p != root / "manifest.json"}
        require(manifest["files"] == files, "Local export changed.")
        print("The 50 selected takes, including camera images, will go to your assigned account.")
        confirm("UPLOAD")
        # A submitted run is immutable. An interrupted transfer can resume before submission.
        ssh(host, f"umask 077; test -x so101-lab/.venv/bin/python && test ! -e {remote}/preset.json && mkdir -p {remote}/dataset")
        subprocess.run(["scp", *SSH, "-r", *map(str, root.iterdir()), f"{host}:{remote}/dataset/"], check=True)
        proof = json.loads(call("verify"))
        require(proof["manifest"] == fingerprint and proof["episodes"] == 50, "Remote verification failed.")
        write(folder / "uploaded.json", dict(host=host, job=job, manifest=fingerprint))
        print("All files verified on the GPU host.")
        return

    require(read(folder / "uploaded.json") == dict(host=host, job=job, manifest=fingerprint),
            "Wrong group, dataset or GPU host. Check the upload receipt.")
    if cmd == "train_act":
        require(read(root / "manifest.json")["takes"] == {str(i): digest(take(folder, i)) for i in indices(folder)},
                "Your selected takes changed. Export and upload again.")
        preset = json.loads(call("preview"))
        require(re.fullmatch("[0-9a-f]{64}", preset["sha"]), "Invalid preset digest")
        print(json.dumps(preset["settings"], indent=2))
        confirm("TRAIN")
        print("Submitting once. If disconnected, open monitor_training.py.")
        print(call("submit", preset["sha"]))
        return

    while True:
        status = json.loads(call("status"))
        require(status["job"] == job, "Unexpected job reply")
        print(json.dumps(status, indent=2), flush=True)
        if cmd != "monitor_training" or status["status"] not in ("starting", "training", "saving"):
            break
        time.sleep(10)
    if cmd == "monitor_training":
        return

    require(status["status"] == "saved", "The model is not ready for download.")
    models = folder / "models"
    models.mkdir(exist_ok=True)
    out = models / job
    temp = models / (job + ".partial")
    if not out.exists():
        temp.mkdir(exist_ok=True)
        subprocess.run(["scp", *SSH, "-r", f"{host}:{remote}/model/.", str(temp)], check=True)
    source = out if out.exists() else temp
    expected = read(source / "checksums.json")
    require(set(expected) == {"config.json", "run.json", "processing.json", "model.safetensors"},
            "Unexpected model files")
    require(all(digest(source / f) == sha for f, sha in expected.items()), "Model checksum error.")
    run_info = read(source / "run.json")
    require(run_info["job"] == job and run_info["dataset_sha256"] == fingerprint, "Model provenance mismatch.")
    if not out.exists():
        temp.rename(out)
    write(folder / "model.json", {"job": job})
    print("Model verified:", out)
