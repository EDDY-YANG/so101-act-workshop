#!/usr/bin/env bash
# One entry on the original student computer. Never starts motion automatically.
set -euo pipefail
cd -- "$(dirname -- "$(realpath -- "$0")")"
unset PYTHONHOME PYTHONPATH CONDA_PREFIX VIRTUAL_ENV LD_LIBRARY_PATH
bash Start_Ubuntu.sh --check-only
cpu="$HOME/.cache/so101-lab/$(cut -c1-16 tools/Runtime.sha256)/Runtime/bin/python3"
exec "$cpu" -IB 05_Deployment/deploy.py "$@"
