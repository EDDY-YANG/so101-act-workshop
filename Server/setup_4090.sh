#!/usr/bin/env bash
# Lab hosts only. Pip operates inside a private GPU environment, never system Python.
set -euo pipefail
umask 077
cd -- "$(dirname -- "$(realpath -- "$0")")/.."
unset PYTHONPATH PYTHONHOME CONDA_PREFIX VIRTUAL_ENV LD_LIBRARY_PATH
base="$HOME/.cache/so101-lab"
cpu="$base/$(cut -c1-16 tools/Runtime.sha256)/Runtime/bin/python3"
gpu="$base/gpu-$(sha256sum Server/gpu.lock | cut -c1-16)"
nvidia-smi --query-gpu=name --format=csv,noheader | grep 'RTX 4090'
if [[ ! -e "$gpu/ready" ]]; then
  echo "Preparing the RTX 4090 cache. The first preparation needs internet and local storage."
  if [[ ! -x "$gpu/bin/python" ]]; then
    "$cpu" -I -m venv --without-pip "$gpu"
  fi
  "$gpu/bin/python" -IB -c 'import sys; assert sys.prefix != sys.base_prefix and sys.version_info[:2] == (3, 12)'
  "$cpu" -I -m pip --python "$gpu/bin/python" install --disable-pip-version-check \
      --only-binary=:all: --extra-index-url https://download.pytorch.org/whl/cu128 -r Server/gpu.lock
fi
export TORCH_HOME="$base/vision"
"$gpu/bin/python" -IB - <<'PY'
from pathlib import Path
import hashlib, torch
from torchvision.models import ResNet18_Weights
from lerobot.policies.act.modeling_act import ACTPolicy
if not torch.cuda.is_available() or "RTX 4090" not in torch.cuda.get_device_name(0):
    raise SystemExit("No assigned RTX 4090 on CUDA:0.")
weights = ResNet18_Weights.IMAGENET1K_V1
weights.get_state_dict(progress=True, check_hash=True)
file = Path(torch.hub.get_dir()) / "checkpoints" / Path(weights.url).name
if not hashlib.sha256(file.read_bytes()).hexdigest().startswith("f37072fd"):
    raise SystemExit("Cached visual backbone mismatch.")
print("Ready:", torch.cuda.get_device_name(0), torch.__version__)
PY
touch "$gpu/ready"
