#!/usr/bin/env bash
# Instructor only. Run once on a dedicated Ubuntu GPU account before the class.
set -euo pipefail
umask 077
cd -- "$(dirname -- "$(realpath -- "$0")")"
base="$HOME/so101-lab"
if [ -e "$base" ]; then echo "Existing installation left untouched: $base"; exit 1; fi
command -v uv >/dev/null || { echo "The instructor needs uv on the GPU host."; exit 1; }
nvidia-smi --query-gpu=name --format=csv,noheader | grep 4090
mkdir -m 700 "$base"
cp session.py policy.py example.json "$base"
cd "$base"
uv venv --python 3.12 .venv
uv pip install --python .venv/bin/python --torch-backend=cu128 \
  "torch==2.10.0" "torchvision==0.25.0" "torchcodec==0.10.0" \
  "lerobot[dataset]==0.7.1" "datasets==5.2.0" "av==15.1.0" "pyarrow==26.0.1"
uv pip freeze --python .venv/bin/python > server.lock
.venv/bin/python - <<'PY'
import torch, policy
from torchvision.models import ResNet18_Weights
assert torch.cuda.is_available() and "4090" in torch.cuda.get_device_name(0)
ResNet18_Weights.IMAGENET1K_V1.get_state_dict(progress=True, check_hash=True)
print("CUDA:", torch.cuda.get_device_name(0))
PY
echo "Review example.json. Install the agreed identical preset as ~/so101-lab/class.json on each host."
