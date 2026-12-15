"""Keep a class dataset and its result on the same physical USB volume."""
from pathlib import Path
import json
import os
import subprocess

ROOT = Path(__file__).resolve().parents[1]
TOKEN = ROOT / "State" / "drive.json"


def usb_info():
    # This Linux check reads mount metadata. It never mounts, formats or chooses a disk.
    if not (ROOT / "Start_Ubuntu.sh").is_file():
        raise ValueError("USB source unavailable. Reinsert the original drive.")
    raw = subprocess.check_output(["findmnt", "-J", "-T", str(ROOT), "-o",
                                   "TARGET,SOURCE,UUID,FSTYPE,OPTIONS"], text=True)
    mount = json.loads(raw)["filesystems"][0]
    source = mount["source"].split("[")[0]
    if not source.startswith("/dev/") or not mount["uuid"] or "rw" not in mount["options"].split(","):
        raise ValueError("Open the extracted SDK on a writable USB disk with a filesystem UUID.")
    links = subprocess.check_output(["lsblk", "-snr", "-o", "TRAN", source], text=True)
    if "usb" not in links.split():
        raise ValueError("The SDK must be on the actual USB drive. Internal disks do not qualify.")
    if os.stat(ROOT).st_dev != os.stat(mount["target"]).st_dev:
        raise ValueError("Mount identity changed.")
    if os.path.samefile(ROOT, mount["target"]):
        raise ValueError("Keep the SDK in its own folder on the drive.")
    for name in ("Data", "State", "Models", "Station"):
        child = ROOT / name
        if child.is_symlink() or (child.exists() and child.stat().st_dev != ROOT.stat().st_dev):
            raise ValueError("Keep all course folders on the original USB volume.")
    return {"uuid": mount["uuid"].upper(), "format": mount["fstype"], "path": mount["target"]}


def require_original():
    info = usb_info()
    if not TOKEN.is_file() or info["uuid"] != json.loads(TOKEN.read_text())["uuid"]:
        raise ValueError("Original USB not found. Insert the volume used by your team.")
    return info


def sync_file(path):
    # Ask the kernel to flush bytes before the subsequent read-back.
    with path.open("rb") as handle:
        os.fsync(handle.fileno())


def bind(write, confirm):
    info = usb_info()
    print("USB mount:", info["path"], " | filesystem:", info["format"], " | UUID:", info["uuid"])
    if TOKEN.exists():
        return require_original()
    confirm("USE USB")
    write(TOKEN, {"uuid": info["uuid"]})
    sync_file(TOKEN)
    return require_original()
