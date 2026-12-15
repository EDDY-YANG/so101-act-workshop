"""Terminal entry points. No import here opens a device or changes a motor."""
import argparse
import contextlib
import fcntl
import hashlib
import json
import os
from pathlib import Path
import platform
import re
import shutil
import subprocess
import sys
import tempfile
from . import runtime
from .drive import bind, require_original

ROOT = Path(__file__).resolve().parents[1]
STATE = ROOT / "State"
STATION = ROOT / "Station"
os.environ.update(HF_HUB_OFFLINE="1", HF_HUB_DISABLE_TELEMETRY="1",
                  RERUN_ANALYTICS_ENABLED="false", PYGAME_HIDE_SUPPORT_PROMPT="1")
os.environ["PATH"] = str(runtime / "bin") + os.pathsep + os.environ["PATH"]
sys.dont_write_bytecode = True
sys.path[:] = [p for p in sys.path if "/.local/lib/python" not in p]


def require(ok, why):
    if not ok:
        raise ValueError(why)


def read(path):
    require(path.is_file(), f"Missing {path.name}. See the previous step in README.md.")
    return json.loads(path.read_text(encoding="utf-8"))


def write(path, obj):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", dir=path.parent, delete=False, encoding="utf-8") as f:
        json.dump(obj, f, indent=2, ensure_ascii=False, allow_nan=False)
        f.write("\n")
    os.replace(f.name, path)


def digest(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def confirm(phrase):
    require(input(f'Type {phrase} to continue, or press Enter to cancel > ').strip() == phrase,
            "Cancelled.")


@contextlib.contextmanager
def exclusive(path):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with path.open("a+") as f:
        try:
            fcntl.flock(f, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            raise ValueError("Another workshop program owns this session. Exit it first.") from None
        yield


def environment(args):
    print("SO-101   /   WORKSHOP 01     •     Fundamentals of Robot Learning")
    require(platform.system() == "Linux" and platform.machine() == "x86_64",
            "Use a Linux x86-64 workstation.")
    require(Path(sys.prefix).resolve() == runtime.resolve(), "Start with bash Start_Ubuntu.sh")
    import torch, torchvision, cv2, av, numpy, pyarrow, rerun, rerun_cli, serial, rustypot, lerobot
    from lerobot.robots.so_follower import SO101Follower
    from lerobot.teleoperators.so_leader import SO101Leader
    from lerobot.policies.act.modeling_act import ACTPolicy
    from lerobot.datasets.lerobot_dataset import LeRobotDataset
    viewer = Path(rerun_cli.__file__).with_name("rerun")
    print(platform.freedesktop_os_release()["PRETTY_NAME"], platform.machine())
    print("Python", platform.python_version(), "  PyTorch", torch.__version__, "  LeRobot", lerobot.__version__)
    print("OpenCV", cv2.__version__, "  PyAV", av.__version__, "  Rerun", rerun.__version__)
    print(subprocess.check_output([viewer, "--version"], text=True, timeout=15).splitlines()[0][:60])
    with tempfile.TemporaryDirectory(dir=ROOT):
        pass
    print("Free space %.1f GiB" % (shutil.disk_usage(ROOT).free / 2**30))
    print("Desktop session:", "detected" if os.getenv("DISPLAY") or os.getenv("WAYLAND_DISPLAY") else "not detected")
    print("Local modules imported. No hardware, display window, model or GPU server was opened.")
    if args.check_only:
        return
    bind(write, confirm)
    if (STATE / "team.json").exists():
        existing = read(STATE / "team.json")["team"]
        require(not args.group or f"team{int(args.group):02d}" == existing, "This USB belongs to another team.")
        print("Continuing", existing, "on the original USB.")
        return
    group = args.group or input("Enter your team number (1–6) > ").strip()
    require(group.isdigit() and 1 <= int(group) <= 6, "Pick a team number from 1 to 6.")
    group = f"team{int(group):02d}"
    write(STATE / "team.json", {"team": group})
    _, folder = team()
    print("Working directory:", folder)
    print("Next   python3 00_Getting_Started/check_devices.py")


def team():
    name = read(STATE / "team.json")["team"]
    require(re.fullmatch(r"team0[1-6]", name), "Please run bash Start_Ubuntu.sh first.")
    folder = ROOT / "Data" / name / "workshop01"
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    return name, folder


def station():
    cfg = read(STATION / "station.json")
    require(re.fullmatch(r"[a-zA-Z0-9_-]{1,32}", cfg["station"]), "Invalid station ID.")
    require((cfg["width"], cfg["height"], cfg["frames_per_second"]) == (640, 480, 30),
            "This edition expects one front RGB camera at 640 x 480 and 30 FPS.")
    require(isinstance(cfg["task"], str) and bool(cfg["task"].strip()), "A task is required.")
    return cfg


def main(cmd, lesson):
    p = argparse.ArgumentParser(description=f"SO-101 Workshop 1 / {cmd.replace('_', ' ')}")
    if cmd == "check_environment":
        p.add_argument("--group")
        p.add_argument("--check-only", action="store_true", help="Import and report only")
    if cmd == "identify_arms":
        p.add_argument("--setup", action="store_true", help="TA: assign identified device paths")
    if cmd in ("zero_calibration", "setup_motors"):
        p.add_argument("--arm", choices=("leader", "follower"), required=True, help="One physical role at a time")
    if cmd == "record":
        p.add_argument("--resume", action="store_true")
    if cmd == "visualize":
        p.add_argument("--episode", required=True, type=int)
        p.add_argument("--save-rrd", action="store_true", help="Save a recording instead of opening the viewer")
    if cmd == "inspect_dataset":
        p.add_argument("--export", action="store_true", help="Freeze and build the 50 selected demonstrations")
    if cmd == "predict":
        p.add_argument("--no-send", required=True, action="store_true",
                       help="Use a saved observation only. This tool never opens hardware.")
        p.add_argument("--episode", required=True, type=int)
    if cmd == "deploy":
        p.add_argument("--no-send", action="store_true", help="Live observations, no commanded motion")
    args = p.parse_args()
    os.umask(0o077)
    try:
        if cmd != "check_environment":
            require_original()
        with exclusive(runtime.parent / "session.lock"):
            if cmd == "check_environment":
                return lesson(None, None, args)
            name, folder = team()
            print(f"Workshop 1   /   {name}   /   {cmd.replace('_', ' ')}")
            return lesson(name, folder, args)
    except (KeyboardInterrupt, EOFError):
        raise SystemExit("Interrupted. Verify the station is safe before touching it.") from None
    except (OSError, ValueError, KeyError, RuntimeError, subprocess.SubprocessError, ImportError) as err:
        raise SystemExit(f"Stopped: {err}") from None
