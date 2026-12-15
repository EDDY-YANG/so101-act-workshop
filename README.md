<p align="center"><img src="docs/assets/pair.png" width="420" alt="White SO-101 follower and dark SO-101 leader"></p>

# SO-101 ACT Workshop

**Workshop 1 · Fundamentals of Robot Learning**

[Start the five chapters](https://eddy-yang.github.io/so101-act-workshop/) · [Assembly lesson](https://eddy-yang.github.io/so101-act-workshop/#hardware/4) · [Canva · 22 slides](https://canva.link/qcbpaupaud1x8tw) · [Web slides](https://eddy-yang.github.io/so101-act-workshop/slides.html)

Yang Taige · First-year engineering · Ubuntu 22.04 x86-64

Teach a real arm to pick up a cube. Your team chooses **50 demonstrations**, inspects the recordings in Rerun and submits one ACT training job to its assigned RTX 4090. Bring the saved policy to Workshop 2 for supervised evaluation.

[**Download the Ubuntu SDK**](https://github.com/EDDY-YANG/so101-act-workshop/releases/latest/download/SO101_ACT_Workshop_Ubuntu22_x86_64.tar.gz) · [Release notes and checksum](https://github.com/EDDY-YANG/so101-act-workshop/releases/latest) · [Tutor setup](TUTOR.md) · [中文速查](QUICKSTART.zh.md)

> **First classroom build.** Software checks are listed in [verification](VERIFICATION.md). A tutor must commission each real station before use. No robot is moved during installation. The physical lab needs a configured leader, follower, camera, accessible stop and supervised workspace.

## Start in one command

Download the **Ubuntu SDK** above. GitHub's green Code → Download ZIP contains source only. Extract the SDK to a writable Linux home folder. Open `SO101_ACT_Workshop`, right-click an empty area and choose **Open in Terminal**.

```bash
bash Start_Ubuntu.sh
```

The launcher verifies and unpacks the included Python runtime on first use. It checks imports, displays available storage and asks for your group number. Enter 1 to 6. You do not need pip, Conda, a local GPU or administrator rights. Keep the shell open in this folder. If you close it, reopen a terminal here.

**Working alone with no hardware?** Run `bash Start_Ubuntu.sh --check-only` and `./Runtime/bin/python3 -IB tests/check_entries.py`. Neither command opens a camera, contacts a training server or activates motors.

## 01 · What is a robot?

Identify the camera and encoders, the controller board and the actuators. Sort the two sets of parts with your tutor. Follow the [official SO-101 build guide](https://huggingface.co/docs/lerobot/so101) and the assembly lesson on the student website.

Run one line at a time. Match labels to cables before assigning roles. The tutor prepares `Station/station.json` and the arm calibrations. Use the same physical devices throughout the lab.

```bash
./Runtime/bin/python3 00_Getting_Started/check_devices.py
./Runtime/bin/python3 01_Hardware/check_ports.py
./Runtime/bin/python3 01_Hardware/identify_arms.py
./Runtime/bin/python3 01_Hardware/check_camera.py
```

The first two commands list devices. The third reports the assigned ports and whether calibration files exist. The last opens one RGB camera in Rerun. Check the fingertips, cube and container are all visible. Press **Q in the terminal** to release the camera.

**Zero calibration** records a reference and the usable range for each motor. It does not send the arm to zero. Use [the tutor instructions](TUTOR.md) before any calibration, ID programming or movement.

## 02 · Controlling a robotic arm

One student operates the leader. One watches the work area and the physical stop. Others observe the traces and take notes. Only one control program may run at a time. Keep hands outside the follower's workspace. Follow the station stop procedure if anything moves unexpectedly. Q and Ctrl+C are software exits only.

```bash
./Runtime/bin/python3 02_Teleoperation/teleoperate.py
```

After your tutor checks the two starting poses, type `START`. Move the leader a small distance and compare the measured and target gripper traces. For a programmed-motion exercise, use an empty bench. Press **P** at two to eight nearby poses on a clear path. Return to the starting pose and use **Q** to finish when safe.

```bash
./Runtime/bin/python3 02_Teleoperation/programmed_motion.py
```

Review the printed points and the whole path with the tutor. This program can move the follower. It waits for `START` and **N** for each step. Use **Q** to exit. A waypoint list has no object detector. Explain why it can miss a moved cube.

## 03 · The robot learning workflow

Choose how your team will teach a single task. Which starts, speeds, routes and operators will you use? Write down one expected failure and the evidence you will look for.

| Stage | What changes hands |
| --- | --- |
| Demonstrate | A person controls the leader, the follower moves the cube |
| Collect | The recorder pairs images and measured positions with intended and sent targets |
| Train | ACT learns to predict a sequence of targets from the current observation |
| Deploy | In Workshop 2 a reviewed policy receives fresh observations |
| Evaluate and improve | Count attempts and study the first error |

## 04 · Collecting demonstration data

Close the practice session. The recorder includes its own teleoperation loop.

```bash
./Runtime/bin/python3 03_Data_Collection/record.py
```

| In the terminal | What happens |
| --- | --- |
| `START` | Enter supervised leader control |
| Enter, then Enter again | Start and finish a take. Complete one pick and place between presses |
| S or R | Select the take, or keep it out of training. Both preserve the original file |
| C | Continue after the leader and follower have been realigned |
| Q | Exit. Finish the current take first or its unsaved frames will be lost |

Check your first recording before collecting more. Take numbers start at 0. Observe the gripper target, actual opening and cube movement on the **elapsed** timeline.

```bash
./Runtime/bin/python3 03_Data_Collection/visualize.py --episode 0
./Runtime/bin/python3 03_Data_Collection/record.py --resume
```

With `--resume`, choose **M** before recording to add or remove a saved take by number. Your team owns the selection. The checker reports missing or malformed data and timing gaps. It never scores an operator's technique.

```bash
./Runtime/bin/python3 03_Data_Collection/inspect_dataset.py
./Runtime/bin/python3 03_Data_Collection/inspect_dataset.py --export
```

Confirm `EXPORT` when exactly 50 distinct examples are selected. This builds a LeRobot dataset with RGB video, Parquet records, metadata and file checksums. The exported timeline uses a nominal 30 Hz grid. Separate host clock readings preserve timing differences. Inspect gaps before export.

## 05 · Training your first policy

Run all four commands from your local Ubuntu terminal, in order. Use the private SSH alias already assigned to your team. The tutor prepares the remote GPU account separately.

```bash
./Runtime/bin/python3 04_Training/upload_dataset.py
./Runtime/bin/python3 04_Training/train_act.py
./Runtime/bin/python3 04_Training/monitor_training.py
./Runtime/bin/python3 04_Training/download_model.py
```

1. Verify the team, dataset and destination before typing `UPLOAD`. Only the selected dataset goes to the assigned account.
2. Read the common training preset. Type `TRAIN` once. Keep the job ID.
3. Monitor steps, loss and elapsed training time. If disconnected, run the monitor again. Ctrl+C stops watching. It does not cancel the server job.
4. Wait for `saved` before downloading. Check the actual update count and whether the common step goal was reached. A time limit can stop a run earlier.

### Finish with a local check

```bash
./Runtime/bin/python3 05_Deployment/load_model.py
./Runtime/bin/python3 05_Deployment/predict.py --no-send --episode 0
```

Use a valid take number. The model receives a recorded image and joint state and predicts a sequence of six-channel targets. No motor command is sent. Record the model ID, actual updates and action shape. The class assesses physical task success in **Workshop 2**.

### Find your files

- `Data/team03/workshop01/takes/` holds individual raw takes for team 3. `selected.json` lists the selected take numbers.
- `exports/` holds immutable dataset versions. `models/` holds downloaded policy bundles.
- `Station/` and `State/` contain local configuration. These folders and all recordings stay out of Git.

### Learn more

[Original ACT paper](https://arxiv.org/abs/2304.13705) · [ACT authors' code](https://github.com/tonyzhaozh/act) · [LeRobot ACT](https://huggingface.co/docs/lerobot/act) · [LeRobot dataset structure](https://huggingface.co/blog/lerobot-datasets-v3) · [Rerun timelines](https://docs.rerun.io/dev/concepts/logging-and-ingestion/timelines/)

The SDK uses Hugging Face's LeRobot implementation of ACT. Read `Server/policy.py` for model inputs and scaling, and `Server/session.py` for the learning loop. The installed LeRobot source is in `Runtime/lib/python3.12/site-packages/lerobot/`.

Copyright (c) 2026 Yang Taige. Original code uses the [MIT license](LICENSE). Course materials and original media are [separately protected](MEDIA_RIGHTS.md). Original demo videos may only be watched on the project website. Written permission is required for recording, copying, embedding or reuse, subject to applicable exceptions. [Third-party credits](THIRD_PARTY.md).
