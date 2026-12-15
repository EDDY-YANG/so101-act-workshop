#!/usr/bin/env bash
# Run with bash even when the USB mount does not allow executing programs.
set -euo pipefail
umask 077
cd -- "$(dirname -- "$(realpath -- "$0")")"
unset PYTHONHOME PYTHONPATH LD_LIBRARY_PATH CONDA_PREFIX VIRTUAL_ENV
export PYTHONNOUSERSITE=1 PYTHONDONTWRITEBYTECODE=1
[ "$(uname -sm)" = "Linux x86_64" ] || { echo "Use Ubuntu on x86-64."; exit 1; }
[ -f Runtime.tar.gz ] || { echo "Download the Ubuntu SDK asset, not the GitHub source ZIP."; exit 1; }
cache="$HOME/.cache/so101-lab/$(cut -c1-16 tools/Runtime.sha256)"
mkdir -p "$cache"
if [ ! -x "$cache/Runtime/bin/python3" ]; then
  echo "Checking the USB runtime and loading it into your local user cache."
  sha256sum --check tools/Runtime.sha256
  tmp=$(mktemp -d "$cache/load-XXXXXXXX")
  tar --no-same-owner -xzf Runtime.tar.gz -C "$tmp"
  test -x "$tmp/Runtime/bin/python3"
  mv -T -n -- "$tmp/Runtime" "$cache/Runtime"
  rmdir -- "$tmp"
fi
exec "$cache/Runtime/bin/python3" -IB 00_Getting_Started/check_environment.py "$@"
