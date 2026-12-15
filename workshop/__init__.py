"""Launch ordinary python3 lesson commands with the verified, portable CPU runtime."""
from pathlib import Path
import os
import sys

root = Path(__file__).resolve().parents[1]
cache = Path.home() / ".cache/so101-lab" / (root / "tools/Runtime.sha256").read_text()[:16]
runtime = cache / "Runtime"

# A USB filesystem may not preserve executable bits or symlinks. Leave Python
# on the local SSD. Launch the same lesson file from the removable directory.
if (root / "Runtime.tar.gz").exists() and Path(sys.prefix).resolve() != runtime.resolve():
    if not (runtime / "bin/python3").is_file():
        raise SystemExit("Run bash Start_Ubuntu.sh first on this computer.")
    clean = {k: v for k, v in os.environ.items()
             if k not in {"PYTHONHOME", "PYTHONPATH", "LD_LIBRARY_PATH", "CONDA_PREFIX", "VIRTUAL_ENV"}}
    exe = str(runtime / "bin/python3")
    os.execve(exe, [exe, "-IB", *sys.argv], clean)
