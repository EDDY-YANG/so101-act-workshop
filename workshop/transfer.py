"""Carry an approved dataset to one GPU host. Publish only a verified USB copy."""
from pathlib import Path
import os
import re
import shutil
import subprocess
import time
import tempfile

from .main import ROOT, digest, read, require, write
from .drive import require_original, sync_file
from .data import indices, take, KEYS
from Server.session import preset, verify

CACHE = Path.home() / ".cache" / "so101-lab"
NAMES = {"config.json", "run.json", "model.safetensors", "processing.json"}


def identifiers(name, folder):
    doc = read(folder / "export.json")
    version = doc["id"]
    require(re.fullmatch("[0-9a-f]{16}", version), "Invalid version.")
    job = name + "-" + version
    return job, doc["manifest"], folder / "exports" / version


def work_path(job, uuid):
    # Separate workspaces even if students use the same Linux login on different days.
    require(re.fullmatch(r"[A-Za-z0-9_.-]+", uuid), "Invalid USB identity.")
    return CACHE / "runs" / uuid / job


def stage(name, folder):
    """Copy the exact exported data to SSD once. Never optimise from USB."""
    drive = require_original()
    job, fingerprint, source = identifiers(name, folder)
    verify(source, fingerprint)
    manifest = read(source / "manifest.json")
    require(not any(f.is_symlink() for f in source.rglob("*")), "Dataset contains links.")
    require(manifest["takes"] == {str(i): digest(take(folder, i)) for i in indices(folder)},
            "The selected recordings have changed. Export again on the student PC.")
    work = work_path(job, drive["uuid"])
    work.mkdir(parents=True, exist_ok=True)
    target = work / "dataset"
    if not target.exists():
        size = sum(f.stat().st_size for f in source.rglob("*") if f.is_file())
        require(shutil.disk_usage(work).free > size + 2**30, "Free more space on the GPU host.")
        pending = Path(tempfile.mkdtemp(prefix="incoming-", dir=work))
        shutil.copytree(source, pending, dirs_exist_ok=True)
        verify(pending, fingerprint)
        require_original()
        pending.rename(target)
    verify(target, fingerprint)
    print(name, "• 50 episodes verified on the SSD •", job)
    return work


def validate_model(path, job, fingerprint):
    """Require the same team, dataset, class preset, six channels and complete files."""
    files = read(path / "checksums.json")
    require(set(files) == NAMES, "Incomplete model bundle.")
    for filename, expected in files.items():
        file = path / filename
        require(not file.is_symlink() and digest(file) == expected, f"Bad model file: {filename}")
    run = read(path / "run.json")
    require(run["job"] == job and run["dataset_sha256"] == fingerprint, "Model belongs to a different dataset.")
    require(run["joints"] == KEYS and run["preset"] == preset(), "Wrong channel order or class preset.")
    require(0 < run["steps"] <= run["preset"]["steps"] and
            0 < run["training_seconds"] <= run["preset"]["max_seconds"], "Invalid training receipt.")
    return run


def publish(name, folder):
    """Keep SSD results, copy into a new directory, reload from USB, then mark ready."""
    from Server import policy
    from .inference import observation
    job, fingerprint, _ = identifiers(name, folder)
    info = require_original()
    work = work_path(job, info["uuid"])
    saved = work / "model"
    validate_model(saved, job, fingerprint)
    models = ROOT / "Models" / name
    models.mkdir(parents=True, exist_ok=True)
    destination = models / job
    if not destination.exists():
        needed = sum(p.stat().st_size for p in saved.iterdir())
        require(shutil.disk_usage(models).free > needed + 32*2**20, "USB full. SSD model kept.")
        stage_dir = Path(tempfile.mkdtemp(prefix="returning-", dir=models))
        for file in sorted(NAMES | {"checksums.json"}):
            require_original()
            shutil.copyfile(saved / file, stage_dir / file)
            sync_file(stage_dir / file)
        validate_model(stage_dir, job, fingerprint)
        require_original()
        stage_dir.rename(destination)
    receipt = validate_model(destination, job, fingerprint)
    require(digest(destination / "checksums.json") == digest(saved / "checksums.json"),
            "Another result is already on the USB. Kept both copies.")
    model, stats, _ = policy.load(destination)
    x = observation(folder, indices(folder)[0])
    policy.predict(model, stats, x)
    require_original()
    write(models / "current.json", {"job": job, "dataset_sha256": fingerprint,
                                    "checksums": digest(destination / "checksums.json")})
    sync_file(models / "current.json")
    os.sync()
    print("USB MODEL VERIFIED", destination)
    print("Updates:", receipt["steps"], "Stop:", receipt["stop_reason"],
          "Training seconds:", receipt["training_seconds"])
    print("Wait for the prompt. Eject the USB in Files before disconnecting.")


def execute(name, folder):
    """One foreground class run. The outer clock also covers a stalled update."""
    job, fingerprint, _ = identifiers(name, folder)
    info = require_original()
    work = work_path(job, info["uuid"])
    verify(work / "dataset", fingerprint)
    cfg = preset()
    gpu = CACHE / ("gpu-" + digest(ROOT / "Server/gpu.lock")[:16]) / "bin/python"
    require(gpu.is_file(), "Run bash Start_4090.sh on the assigned host.")
    print("Job:", job, "Class settings:", cfg, flush=True)
    if (work / "model").is_dir():
        print("SSD copy already saved. Rechecking the return only.")
        return publish(name, folder)
    require(not (work / "started").exists(), "This job already started. Ask the tutor to review status.json.")
    server = work / "Server"
    server.mkdir(exist_ok=True)
    for file in ("session.py", "policy.py", "class.json"):
        shutil.copyfile(ROOT / "Server" / file, server / file)
    require_original()
    # The worker reads no files from removable media during optimisation.
    proc = subprocess.Popen([gpu, "-IBu", server / "session.py", job, fingerprint], cwd=work)
    try:
        while proc.poll() is None:
            clock = work / "clock.json"
            if clock.exists() and not (work / "updates_done.json").exists():
                if time.monotonic() >= read(clock)["deadline"]:
                    raise RuntimeError("50-minute update deadline reached. No unverified export.")
            time.sleep(0.2)
        require(proc.returncode == 0, f"Worker failed. Check {work / 'status.json'}.")
    finally:
        if proc.poll() is None:
            proc.terminate()
            try:
                proc.wait(timeout=8)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait()
    publish(name, folder)


def monitor(name, folder):
    job, _, _ = identifiers(name, folder)
    print(read(work_path(job, require_original()["uuid"]) / "status.json"))
