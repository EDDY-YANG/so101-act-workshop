# Workshop 1 · Tutor checklist

## Before the room opens

Use one Linux account and one extracted SDK per station, with an assigned private server account. Prepare Ubuntu 22.04 x86-64 Desktop, a working graphics session for Rerun, an executable home folder, V4L2 RGB input, OpenSSH client tools and serial/camera permissions. Budget at least 3 GiB for the unpacked runtime and cache plus separate space for recordings and model bundles. Test actual free space and throughput with the target lesson.

1. Verify the archive checksum against the release. Run `bash Start_Ubuntu.sh --check-only` and `./Runtime/bin/python3 -IB tests/check_entries.py`. Choose the team with `bash Start_Ubuntu.sh`.
2. Give students the parts kit. Work through the website assembly lesson and [official SO-101 instructions](https://huggingface.co/docs/lerobot/so101). Confirm the actual kit revision, gear assignments, power ratings and the intended controller connections. Agree on the physical stop procedure. One person has control at a time.
3. Use `check_ports.py` with the board labels. The tutor can register the labeled paths once per bench. Connect the controllers and camera for registration. Distinguish them with their stable by-id paths or fixed labeled by-path ports. Recheck physical identity after cable or station changes.
4. Confirm working USB access, a current front image and matching calibration. Verify the commanded and measured reference poses, clearances, movement limits, thermal state and shutdown behavior with a competent supervisor before students operate. The software has no collision detection or independent emergency stop. Loss of torque can cause a gravity-driven drop. Support the arm using your lab's procedure.

## Station registration

```bash
./Runtime/bin/python3 01_Hardware/check_ports.py
./Runtime/bin/python3 00_Getting_Started/check_devices.py
./Runtime/bin/python3 01_Hardware/identify_arms.py --setup
```

Enter the permanent bench ID, stable leader, follower and camera paths and the SSH host alias. The resulting private file is `Station/station.json`. An example schema is in `Config/`. The SDK uses one front RGB camera at 640 × 480 and a nominal 30 Hz. If the OS lacks stable paths, fix the workstation setup before use. Never guess serial roles from the numbers.

### Fresh kits only

The following commands write motor IDs and communication settings. Use each only during supervised preparation of the corresponding unconfigured set. Read the [motor setup instructions](https://huggingface.co/docs/lerobot/so101) before starting. Only the single motor requested by the wizard may be on the bus. Do not run these commands on a completed chain.

```bash
./Runtime/bin/python3 01_Hardware/setup_motors.py --arm follower
./Runtime/bin/python3 01_Hardware/setup_motors.py --arm leader
```

### Zero reference and travel

After mechanical assembly, secure the bases, support the links and check the mechanism. If calibration is absent or invalid, follow the LeRobot prompts separately for each role. Review an existing calibration before deciding whether to reuse it. Calibration writes settings. It does not home a robot.

```bash
./Runtime/bin/python3 01_Hardware/zero_calibration.py --arm follower
./Runtime/bin/python3 01_Hardware/zero_calibration.py --arm leader
./Runtime/bin/python3 01_Hardware/identify_arms.py
./Runtime/bin/python3 01_Hardware/check_camera.py
```

The role-specific calibration files are alternative entry points to the same routine. Avoid repeating calibration on an already verified station. Treat a change in the camera, arms, cables, labels or references as a new station check.

## Assign a GPU

The student bundle is for local CPU use. Prepare one private Linux account on an independently assigned RTX 4090 with a compatible NVIDIA driver, internet access and `uv`. Verify resolution and bandwidth before class. Set up SSH keys and the verified host key on the student workstation. This SDK does not provision paid machines or accept unknown host keys.

On the **GPU host**, run `bash Server/setup_4090.sh` once from a checkout of the same release. The script creates an isolated environment at `~/so101-lab`, verifies CUDA and warms the ResNet-18 cache. It refuses to replace an existing installation and never starts training. Keep each account private. The example preset is a proposal, not a benchmark.

After a rehearsal, agree on the seed, number of steps, time ceiling, chunk size, batch size and learning rate. Install that same approved JSON as `~/so101-lab/class.json` on each GPU account. The training script uses single-GPU float32 ACT, a ResNet-18 visual backbone and AdamW. The time budget covers the optimization loop, excluding setup, data transfer and model verification. It stops at the first budget reached. Record actual step counts and elapsed times. Reserve time and storage for transfer and saving. Do not count a time-limited run as having reached the planned step count.

A run's name is derived from its group and selected data. Sessions are detached on hosts that allow user processes to persist after logout. Check the host policy first. If a job stops, inspect its `worker.log` in the private job directory. Confirm ownership and job state before intervening. The model export contains no optimizer state and cannot resume training exactly. The SDK neither restarts training nor deletes remote datasets automatically.

## Boundaries

- This is the five-chapter **Workshop 1** release. Offline prediction uses a stored image with no motor access. Physical policy evaluation is a separate lesson.
- Logging uses separate host times for received frames, state reads, leader reads and submitted commands. These do not measure hardware synchronization. A camera may repeat an image. Check video and timestamps in Rerun before selection.
- The recorder holds a take in memory until Enter ends it. Each take is limited to two minutes. Finish before quitting. Do not reset the task while the follower can move.
- An actual class of novice builders may need a separate preparation period. Rehearse a full station before committing to the three-hour timetable.
