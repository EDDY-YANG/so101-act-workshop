#!/usr/bin/env bash
# Run from the SAME USB on the GPU workstation. No SSH or server address is used.
set -euo pipefail
cd -- "$(dirname -- "$(realpath -- "$0")")"
unset PYTHONHOME PYTHONPATH CONDA_PREFIX VIRTUAL_ENV LD_LIBRARY_PATH
export PYTHONDONTWRITEBYTECODE=1 PYTHONNOUSERSITE=1
if [[ "$#" -gt 1 || ("$#" -eq 1 && "$1" != "--prepare") ]]; then
  echo "Use bash Start_4090.sh to train or add --prepare to cache software only."; exit 2
fi
bash Start_Ubuntu.sh --check-only
cpu="$HOME/.cache/so101-lab/$(cut -c1-16 tools/Runtime.sha256)/Runtime/bin/python3"
if [[ "$#" -eq 1 ]]; then
  bash Server/setup_4090.sh
  exit 0
fi
# Reject an absent or changed export before any GPU downloads.
"$cpu" -IB 04_Training/stage_dataset.py
bash Server/setup_4090.sh
export TORCH_HOME="$HOME/.cache/so101-lab/vision"
exec "$cpu" -IB 04_Training/train_act.py
