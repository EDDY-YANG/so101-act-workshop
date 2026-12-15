#!/usr/bin/env bash
# Opens the bundled Python runtime. Never contacts hardware or a remote host.
set -euo pipefail
cd -- "$(dirname -- "$(realpath -- "$0")")"
if [[ "$(uname -m)" != x86_64 || "$(uname -s)" != Linux ]]; then
  echo "Use the Ubuntu 22.04 x86-64 workstation." >&2
  exit 1
fi
if [[ ! -f Runtime/bin/python3 && -f Runtime.tar.gz ]]; then
  echo "Checking the bundled runtime. Internet access is not required."
  sha256sum --check tools/Runtime.sha256
  if [[ -e Runtime ]]; then
    echo "An incomplete Runtime folder exists. Extract a fresh copy of the SDK." >&2
    exit 2
  fi
  # Extract to a unique private directory. Only a completed runtime becomes active.
  staging=$(mktemp -d "$PWD/.setup-XXXXXXXX")
  tar --no-same-owner -xzf Runtime.tar.gz -C "$staging"
  test -x "$staging/Runtime/bin/python3"
  mv -T -n -- "$staging/Runtime" "$PWD/Runtime"
  rmdir -- "$staging"
fi
if [[ ! -f Runtime/bin/python3 ]]; then
  echo "This is a source checkout. Download the SDK archive with Runtime from" >&2
  echo "https://github.com/EDDY-YANG/so101-act-workshop/releases/latest/download/SO101_ACT_Workshop_Ubuntu22_x86_64.tar.gz" >&2
  exit 2
fi
unset PYTHONHOME PYTHONPATH LD_LIBRARY_PATH VIRTUAL_ENV CONDA_PREFIX
export PYTHONNOUSERSITE=1 PYTHONDONTWRITEBYTECODE=1
export PATH="$PWD/Runtime/bin:$PATH"
if [[ ! -x Runtime/bin/python3 ]]; then
  echo "Extract the archive with tar in a Linux home folder on an executable volume." >&2
  exit 2
fi
exec ./Runtime/bin/python3 -I -B 00_Getting_Started/check_environment.py "$@"
