# Workshop 1 · Verification record

**Scope** — Ubuntu build 0.1.0, 16 December 2026. The following observations are from the release build process on an RTX 4090 host. They do not certify a classroom robot.

| Area | What was actually checked |
| --- | --- |
| Portable runtime | The same compressed runtime unpacked from a new path containing spaces. Ubuntu 24.04.5 host and an isolated Ubuntu Base 22.04.5 x86-64 user space ran the launcher. The latter shares the host kernel and is headless. It is not a full desktop installation. |
| Python and device libraries | CPython 3.12.15, PyTorch 2.10.0 CPU, OpenCV 4.14.0, PyAV 15.1.0, LeRobot 0.7.1, Rerun 0.39.0, the motor drivers and ACT imports. The headless base image lacks an SSH client. Supply OpenSSH on lab desktops as described in the tutor checklist. |
| Lesson commands | The 20 entry points accept `--help`. The offline test also constructs both SO-101 interfaces without connecting, checks six-channel order and rejects missing bindings and malformed job IDs. |
| Dataset and Rerun | One [public SO-101 recording](THIRD_PARTY.md), 533 frames at 30 Hz, was decoded, selected, written to RRD and exported through LeRobot. Checked three RGB frame shapes and matching state/action rows after reloading. A single selected take could not enter the class training export. This is a file-format test. The source has one timestamp and one action per row, so the test cannot measure inter-device timing or target clipping. |
| CPU ACT | One real recorded input, randomly initialized ACT, finite loss calculation, a 1 × 30 × 6 prediction and a bit-exact save/reload comparison. No optimization steps. |
| CUDA ACT | A separate PyTorch 2.10.0+cu128 environment on an NVIDIA GeForce RTX 4090 completed a no-gradient objective calculation and a finite 1 × 30 × 6 prediction. No model was trained or released. |

**Still requires a supervised station** — live serial roles and motor ID writes, zero calibration, camera streaming, interactive Rerun window, real-time following, programmed movement and physical stop behavior. The 50-take network transfer, school account permissions, full GPU training, class throughput and any pick-and-place success rate are unverified.

## Reproduce the offline checks

Run `bash Start_Ubuntu.sh --check-only` and `./Runtime/bin/python3 -IB tests/check_entries.py`. For the data round trip, put the two files from [the fixed public revision](https://huggingface.co/datasets/zaringleb/pick_cube_homelab_so101/tree/ea3df08b283188a77653d90585567085d97a215a) in an isolated directory named `example` outside the team datasets. Save `videos/chunk-000/observation.images.top/episode_000000.mp4` as `one.mp4` and `data/chunk-000/episode_000000.parquet` as `one.parquet`. The test verifies both SHA-256 sums and refuses to overwrite an existing result.

```bash
./Runtime/bin/python3 -IB tests/public_episode.py example result
./Runtime/bin/python3 -IB tests/act_roundtrip.py result/dataset
```

Test observations must never be entered into the 50-take classroom selection.
