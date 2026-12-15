# Workshop 1 · Verification record

**Scope** — Ubuntu USB build 0.2.0, 16 December 2026. The following observations are from the release build process on an RTX 4090 host. They do not certify a classroom robot.

| Area | What was actually checked |
| --- | --- |
| Portable runtime | The same compressed runtime unpacked from a new path containing spaces. Ubuntu 24.04.5 host and an isolated Ubuntu Base 22.04.5 x86-64 user space ran the launcher. The latter shares the host kernel and is headless. It is not a full desktop installation. |
| Python and device libraries | CPython 3.12.15, PyTorch 2.10.0 CPU, OpenCV 4.14.0, PyAV 15.1.0, LeRobot 0.7.1, Rerun 0.39.0, the motor drivers and ACT imports. The USB workflow uses no SSH client. |
| Lesson commands | The 21 entry points accept `--help`. The offline test also constructs both SO-101 interfaces without connecting, checks six-channel order and rejects missing bindings and malformed job IDs. |
| Dataset and Rerun | One [public SO-101 recording](THIRD_PARTY.md), 533 frames at 30 Hz, was decoded, selected, written to RRD and exported through LeRobot. Checked three RGB frame shapes and matching state/action rows after reloading. A single selected take could not enter the class training export. This is a file-format test. The source has one timestamp and one action per row, so the test cannot measure inter-device timing or target clipping. |
| CPU ACT | One real recorded input, randomly initialized ACT, finite loss calculation, a 1 × 30 × 6 prediction and a bit-exact save/reload comparison. No optimization steps. |
| CUDA ACT | A separate PyTorch 2.10.0+cu128 environment on an NVIDIA GeForce RTX 4090 completed a no-gradient objective calculation and a finite 1 × 30 × 6 prediction. No model was trained or released. |

A separate 4090 diagnostic used one public episode as a source for ten shuffled batches of eight with 30 future targets. Forward and backward calculations returned finite losses, with no optimiser updates. Peak allocated CUDA memory was approximately 1,560 MiB for this diagnostic only. This is not a full-run memory or time estimate. The verification includes a headless Rerun capture. The data did not come from a student station.

**Still requires a supervised station** — live serial roles and motor ID writes, zero calibration, camera streaming, interactive Rerun window, real-time following, programmed movement and physical stop behavior. USB removal and return across physical workstations, the 50-take transfer, complete training job, end-to-end time limit, write-back to real removable media and actual deployment remain unverified. An internal-disk staging attempt was correctly refused. No test bypassed the physical USB check.

## Reproduce the offline checks

### Physical USB follow-up · 16 December 2026

The USB build launched from an actual writable exFAT flash drive on the RTX 4090 computer using a fresh local CPU cache. It recorded a team binding, opened the single public 533-frame take and wrote a Rerun recording to USB. It refused to export one take as 50. Both the training launcher and deployment check refused to proceed without a completed export. An independent temporary save and reload of the randomly initialised model reproduced the same prediction. These checks used no class hardware and never ran an optimiser update. The two-computer handover with a trained policy remains a separate acceptance test.

### Reproduction steps

Run `bash Start_Ubuntu.sh --check-only` and `python3 -IB tests/check_entries.py`. For the data round trip, put the two files from [the fixed public revision](https://huggingface.co/datasets/zaringleb/pick_cube_homelab_so101/tree/ea3df08b283188a77653d90585567085d97a215a) in an isolated directory named `example` outside the team datasets. Save `videos/chunk-000/observation.images.top/episode_000000.mp4` as `one.mp4` and `data/chunk-000/episode_000000.parquet` as `one.parquet`. The test verifies both SHA-256 sums and refuses to overwrite an existing result.

```bash
python3 -IB tests/public_episode.py example result
python3 -IB tests/act_roundtrip.py result/dataset
```

Test observations must never be entered into the 50-take classroom selection.
