# Workshop 1 · Tutor checklist

## Before the room opens

Prepare a separate team USB, robot workstation and assigned GPU account per group. Prepare Ubuntu 22.04 x86-64 Desktop, a working graphics session for Rerun, a writable and executable home cache, V4L2 RGB input, findmnt, lsblk, Python 3 and serial/camera permissions. Budget at least 3 GiB for the unpacked runtime and cache plus separate space for recordings and model bundles. Test actual free space and throughput with the target lesson.

1. Verify the archive checksum against the release. Run `bash Start_Ubuntu.sh --check-only` and `python3 -IB tests/check_entries.py`. Choose the team with `bash Start_Ubuntu.sh`.
2. Give students the parts kit. Work through the website assembly lesson and [official SO-101 instructions](https://huggingface.co/docs/lerobot/so101). Confirm the actual kit revision, gear assignments, power ratings and the intended controller connections. Agree on the physical stop procedure. One person has control at a time.
3. Use `check_ports.py` with the board labels. The tutor can register the labeled paths once per bench. Connect the controllers and camera for registration. Distinguish them with their stable by-id paths or fixed labeled by-path ports. Recheck physical identity after cable or station changes.
4. Confirm working USB access, a current front image and matching calibration. Verify the commanded and measured reference poses, clearances, movement limits, thermal state and shutdown behavior with a competent supervisor before students operate. The software has no collision detection or independent emergency stop. Loss of torque can cause a gravity-driven drop. Support the arm using your lab's procedure.

## Station registration

```bash
python3 01_Hardware/check_ports.py
python3 00_Getting_Started/check_devices.py
python3 01_Hardware/identify_arms.py --setup
```

Enter the permanent bench ID, stable leader, follower and camera paths. The resulting private file is `Station/station.json`. An example schema is in `Config/`. The SDK uses one front RGB camera at 640 × 480 and a nominal 30 Hz. If the OS lacks stable paths, fix the workstation setup before use. Never guess serial roles from the numbers.

### Fresh kits only

The following commands write motor IDs and communication settings. Use each only during supervised preparation of the corresponding unconfigured set. Read the [motor setup instructions](https://huggingface.co/docs/lerobot/so101) before starting. Only the single motor requested by the wizard may be on the bus. Do not run these commands on a completed chain.

```bash
python3 01_Hardware/setup_motors.py --arm follower
python3 01_Hardware/setup_motors.py --arm leader
```

### Zero reference and travel

After mechanical assembly, secure the bases, support the links and check the mechanism. If calibration is absent or invalid, follow the LeRobot prompts separately for each role. Review an existing calibration before deciding whether to reuse it. Calibration writes settings. It does not home a robot.

```bash
python3 01_Hardware/zero_calibration.py --arm follower
python3 01_Hardware/zero_calibration.py --arm leader
python3 01_Hardware/identify_arms.py
python3 01_Hardware/check_camera.py
```

The role-specific calibration files are alternative entry points to the same routine. Avoid repeating calibration on an already verified station. Treat a change in the camera, arms, cables, labels or references as a new station check.

## Assign a GPU

Use one prepared Ubuntu 22.04 workstation with a dedicated RTX 4090 per team. Verify the NVIDIA driver supports the bundled training stack. The complete GPU dependency list is in `Server/gpu.lock`. Before class, use the actual lab account and a copy of the bundle on the workstation.

```bash
bash Start_4090.sh --prepare
```

This one-time step needs internet for the CUDA wheels and ImageNet ResNet-18 weights. The lab account needs adequate space for packages, caches, staged datasets and exported policies. Provision at least 25 GiB plus the actual datasets and outputs, then measure peak use on the real host. No global Python packages, drivers or system settings are installed. A new home directory will need its own cache. Do not time a cold installation as part of a one-hour booking.

On the class day, students plug in their original USB, open its SDK directory and run `bash Start_4090.sh`. Input is verified against the selected manifest and copied to `~/.cache/so101-lab/runs/<USB UUID>/<job>/dataset`. Training runs in the foreground from the local copy. Keep the terminal, account and USB active. No network transfer of recordings is needed.

**Training policy.** The same preset in `Server/class.json` applies to all groups. Batch 8, ACT chunk 30, 20,000 updates, seed 42, AdamW, 0.00001 learning rate, 0.0001 weight decay. The optimisation loop has a 3,000-second ceiling. It stops scheduling updates shortly before the deadline to finish synchronisation. The parent checks an independent monotonic deadline. If a worker hangs or overruns, the program refuses to publish an unverified result. Time spent on preparation, loading, transfer, export or validation is extra. Compare achieved updates and stop reasons across stations.

**Storage and retry.** Only a verified save creates the current model pointer on USB. An existing completed job is never trained twice. The same job with an incomplete marker needs staff review. Keep the successful local model until the return check passes. Use `python3 04_Training/monitor_training.py` for the last saved status when the foreground process has ended. Do not remove private caches or unique raw data automatically. Each station retains one weights-only inference bundle per distinct submitted dataset. There is no exact training resume.

## Boundaries

- This is the five-chapter **Workshop 1** release. Workshop 1 includes a handover to the live deployment program. Use a read-only check first. Full physical evaluation belongs to Workshop 2.
- Logging uses separate host times for received frames, state reads, leader reads and submitted commands. These do not measure hardware synchronization. A camera may repeat an image. Check video and timestamps in Rerun before selection.
- The recorder holds a take in memory until Enter ends it. Each take is limited to two minutes. Finish before quitting. Do not reset the task while the follower can move.
- An actual class of novice builders may need a separate preparation period. Rehearse a full station before committing to the three-hour timetable.
