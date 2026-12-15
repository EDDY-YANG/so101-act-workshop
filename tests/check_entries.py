"""Read-only integration tests. Uses a temporary project with no motor configuration."""
import ast
import importlib.util
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
entries = sorted(root.glob("0[0-5]_*/*.py"))
assert len(entries) == 21, len(entries)
for filename in sorted(root.rglob("*.py")) if not (root / "Runtime").exists() else entries:
    ast.parse(filename.read_text(), str(filename))

for filename in entries:
    # --help always exits before looking up a team or opening any device.
    out = subprocess.run([sys.executable, "-IB", filename, "--help"], capture_output=True, text=True)
    assert out.returncode == 0 and "usage:" in out.stdout, (filename, out.stderr)
    print("OK", filename.relative_to(root))

sys.path.insert(0, str(root))
from workshop import hardware, transfer, inference, deployment
from workshop.main import require
from workshop.data import KEYS, COUNT
from Server import session

assert COUNT == 50 and len(KEYS) == 6
for name in ["leader", "follower"]:
    # Construction is offline. Do not call connect, calibrate, configure or send_action.
    robot = hardware.arm({"station": "offline", name: "/dev/null"}, name)
    assert not robot.is_connected
    assert list(robot.action_features) == KEYS

try:
    hardware.paths({"leader": None})
except ValueError:
    pass
else:
    raise AssertionError("Missing binding accepted")
try:
    session.main("../outside", "0"*64)
except ValueError:
    pass
else:
    raise AssertionError("Bad job identifier accepted")
print("Imports, SO-101 joint order and missing-device/job checks OK. No motor connections.")
