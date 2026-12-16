<p align="center"><img src="docs/assets/pair.png" width="420" alt="White SO-101 follower and dark SO-101 leader"></p>

# SO-101 ACT Workshop

**Workshop 1 · Fundamentals of Robot Learning**

[**Parts, prices and buying links · 采购清单与价格**](https://eddy-yang.github.io/so101-act-workshop/prices.html) · [Price table on GitHub](docs/assets/workshop/Prices.csv) · [中文预算](https://eddy-yang.github.io/so101-act-workshop/prices.html?zh)

[Five chapters](https://eddy-yang.github.io/so101-act-workshop/) · [Assembly photo guide](https://eddy-yang.github.io/so101-act-workshop/#hardware/4) · [USB and local files](https://eddy-yang.github.io/so101-act-workshop/#storage) · [Intro · 12 slides](https://eddy-yang.github.io/so101-act-workshop/slides.html?intro) · [Workshop 1 · 99 slides](https://eddy-yang.github.io/so101-act-workshop/slides.html)

Yang Taige · First-year engineering · Ubuntu 22.04 x86-64

**Using a USB drive?** Open [the lab guide](docs/index.html) or [the slide reader](docs/deck.html) from this revision. Previously released SDK archives retain their original pages. The offline reader uses still images. Visit the course site for animation and interactive 3D. The instructor prepares the GPU computer before class.

Teach a real arm to pick up a cube. Your team chooses **50 demonstrations**, inspects the recordings in Rerun and takes the same USB drive to its assigned RTX 4090. Bring the saved policy to Workshop 2 for supervised evaluation.

[**Download the Ubuntu SDK**](https://github.com/EDDY-YANG/so101-act-workshop/releases/latest/download/SO101_ACT_Workshop_Ubuntu22_x86_64.tar.gz) · [Release notes and checksum](https://github.com/EDDY-YANG/so101-act-workshop/releases/latest) · [Tutor setup](TUTOR.md) · [中文速查](QUICKSTART.zh.md)

## Buying for the class

Budget for **six teams of five** on 16 December 2026. Prices are in CNY. The two Tmall amounts are single-item offers. Confirm bulk pricing, the camera contents and shipping with the supplier.

| Item and supplier | What to order | Unit price | Six teams |
|---|---|---:|---:|
| [Seeed SO-ARM101 Pro](https://detail.tmall.com/item.htm?id=877820346195&skuId=5751977717118) | 6 unassembled pairs with printed parts, black leader and white follower. Select 专业版（散件）. | ¥1,319 | ¥7,914 |
| [Seeed wrist camera](https://detail.tmall.com/item.htm?id=877820346195&skuId=6140217453105) | 6 × 100079619, 720p USB RGB, 100° diagonal. Skip this purchase if bundled. | ¥129 | ¥774 |
| [Plywood search](https://s.taobao.com/search?q=3mm%20%E6%BF%80%E5%85%89%E5%88%87%E5%89%B2%20%E6%A4%B4%E6%9C%A8%E8%83%B6%E5%90%88%E6%9D%BF%201220%202440%20%E5%AE%9A%E5%88%B6) | 5 sheets, 1220 × 2440 × 3 mm, cut into 600 × 460 mm blanks | ~¥54 | ¥270 |
| [PLA search](https://s.taobao.com/search?q=PLA%201.75mm%201kg%20%E9%9D%92%E7%BB%BF%20%E7%BA%A2%E8%89%B2%203D%E6%89%93%E5%8D%B0%E8%80%97%E6%9D%90) | 3 × 1 kg, two teal and one red, including brackets and the task objects | ~¥36 | ¥108 |
| [Screws](https://s.taobao.com/search?q=M4%20%E9%BB%91%E8%89%B2%20%E5%85%A8%E7%89%99%20%E5%86%85%E5%85%AD%E8%A7%92%20%E5%9C%86%E6%9F%B1%E5%A4%B4%20%E8%9E%BA%E4%B8%9D%2016%2020%2045) and [nuts and washers](https://s.taobao.com/search?q=M4%20%E5%85%AD%E8%A7%92%E8%9E%BA%E6%AF%8D%20%E5%B9%B3%E5%9E%AB%E5%9C%88%20%E5%A4%A7%E5%9E%AB%E7%89%87%20%E7%A2%B3%E9%92%A2) | 25 M4 sets per station plus wrist hardware | ~¥8/team | ¥48 |
| [Pads](https://s.taobao.com/search?q=%E6%A9%A1%E8%83%B6%E8%84%9A%E5%9E%AB%2020x9mm%20%E9%98%B2%E6%BB%91%E5%9E%AB%20%E8%87%AA%E7%B2%98), [glue](https://s.taobao.com/search?q=%E6%9C%A8%E5%B7%A5%E7%99%BD%E4%B9%B3%E8%83%B6) and [grid paper](https://s.taobao.com/search?q=A3%20%E5%93%91%E5%85%89%20%E6%89%93%E5%8D%B0%E7%BA%B8) | One set per team | ~¥5/team | ¥30 |
| **Arms, optional wrist camera and fixture** | **¥1,524 per team** | | **¥9,144** |

**Source separately.** The SDK needs a fixed front camera, a stand and one team USB drive. Enter your own quotes in the [cost calculator](https://eddy-yang.github.io/so101-act-workshop/prices.html). For comparison, the [Seeed RGB camera](https://detail.tmall.com/item.htm?id=877820346195&skuId=6140217453105) and [desktop mount](https://detail.tmall.com/item.htm?id=1085795231205&skuId=6306688787968) cost ¥129 + ¥122 per team. The [32 GB or larger USB drive](https://s.taobao.com/search?q=U%E7%9B%98%2032GB%20USB3.0) allowance is ¥40 per team. Local cutting and printing are assumed. Shipping, machine charges, computers and GPU time are excluded.

## Engineering Challenge 1

[Watch the centre pick and rotate the 3D station](https://eddy-yang.github.io/so101-act-workshop/#station) · [Intro slide 10](https://eddy-yang.github.io/so101-act-workshop/slides.html?intro#10) · [Workshop 1 slide 10](https://eddy-yang.github.io/so101-act-workshop/slides.html#10)

The 7.2-second MuJoCo simulation follows a programmed path. Blender renders one pick from the centre of the grid. In Workshop 2, a trained policy gets one attempt at each of 20 common starting positions. Keep the bucket fixed. Count only cubes that stay inside after release. Each success earns five percentage points.

<a href="https://eddy-yang.github.io/so101-act-workshop/#kit"><img src="docs/assets/kit.png" alt="Team inventory. Five panels, eight corner brackets, two clamps, M4 hardware, a black leader and a white follower."></a>

[Team kit](https://eddy-yang.github.io/so101-act-workshop/#kit) · [Parts list](docs/assets/workshop/BOM.csv) · [3D scene](docs/assets/workshop/station.glb) · [Assembly guide](docs/assets/workshop/Workshop_Build.pdf) · [Fixture drawings and printable parts](docs/assets/workshop/SO101_Fixture.zip)

A team uses seven sheets to make five finished panels. The 25 M4 sets include 16 for the walls, seven for the deck and cup seat, and two for the arm clamps. The front camera and its stand are supplied separately. The SDK captures one fixed front RGB stream at 640 × 480 and 30 Hz. The wrist camera is an optional accessory. Check fit, reach and visibility at the real bench before use.

> **First classroom build.** Software checks are listed in [verification](VERIFICATION.md). A tutor must commission each real station before use. No robot is moved during installation. The physical lab needs a configured leader, follower, camera, accessible stop and supervised workspace.

## The three commands to remember

| Computer | Run from SO101_ACT_Workshop on the USB | Outcome |
| --- | --- | --- |
| Your Ubuntu PC | `bash Start_Ubuntu.sh` | Set up this group, then follow Chapters 1–4 |
| Assigned Ubuntu 22.04 GPU workstation | `bash Start_4090.sh` | Verify 50 takes, train on the SSD and return the policy to USB |
| Original robot workstation | `bash Deploy.sh` | Check the returned policy and enter supervised standby |

Keep the USB inserted until the program ends. Eject it through the file manager before changing computers. Do not upload student recordings to GitHub. No SSH keys or hostnames are required.

**One project folder is enough.** Leave the extracted SDK on USB. Both computers unpack the CPU runtime into their own user cache. The 4090 also caches CUDA, the visual backbone, the exported data and a job copy of `session.py`, `policy.py` and `class.json`. Its saved model remains available to recover a failed USB return. The student PC loads the returned result from the drive.

## Start in one command

Download the **Ubuntu SDK** above. GitHub's green Code → Download ZIP contains source only. Save and **extract the SDK onto your team’s USB drive**. Keep all files together. A writable exFAT or ext4 USB volume with at least 32 GB is recommended. Open `SO101_ACT_Workshop`, right-click an empty area and choose **Open in Terminal**.

```bash
bash Start_Ubuntu.sh
```

The launcher verifies and unpacks Python into your local SSD cache on first use. The scripts, selected takes and model travel on USB. It checks imports, displays available storage and asks for your group number. Enter 1 to 6. You do not need pip, Conda, a local GPU or administrator rights. Type `USE USB` after checking the displayed drive. Keep the shell open in this folder. If you close it, reopen a terminal here.

**Working alone with no hardware?** Run `bash Start_Ubuntu.sh --check-only` and `python3 -IB tests/check_entries.py`. Neither command opens a camera, contacts a training server or activates motors.

## 01 · What is a robot?

Identify the camera and encoders, the controller board and the actuators. Sort the two sets of parts with your tutor. Follow the [official SO-101 build guide](https://huggingface.co/docs/lerobot/so101) and the assembly lesson on the student website.

Run one line at a time. Match labels to cables before assigning roles. The tutor prepares `Station/station.json` and the arm calibrations. Use the same physical devices throughout the lab.

```bash
python3 00_Getting_Started/check_devices.py
python3 01_Hardware/check_ports.py
python3 01_Hardware/identify_arms.py
python3 01_Hardware/check_camera.py
```

The first two commands list devices. The third reports the assigned ports and whether calibration files exist. The last opens one RGB camera in Rerun. Check the fingertips, cube and container are all visible. Press **Q in the terminal** to release the camera.

**Zero calibration** records a reference and the usable range for each motor. It does not send the arm to zero. Use [the tutor instructions](TUTOR.md) before any calibration, ID programming or movement.

## 02 · Controlling a robotic arm

One student operates the leader. One watches the work area and the physical stop. Others observe the traces and take notes. Only one control program may run at a time. Keep hands outside the follower's workspace. Follow the station stop procedure if anything moves unexpectedly. Q and Ctrl+C are software exits only.

```bash
python3 02_Teleoperation/teleoperate.py
```

After your tutor checks the two starting poses, type `START`. Move the leader a small distance and compare the measured and target gripper traces. For a programmed-motion exercise, use an empty bench. Press **P** at two to eight nearby poses on a clear path. Return to the starting pose and use **Q** to finish when safe.

```bash
python3 02_Teleoperation/programmed_motion.py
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
python3 03_Data_Collection/record.py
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
python3 03_Data_Collection/visualize.py --episode 0
python3 03_Data_Collection/record.py --resume
```

With `--resume`, choose **M** before recording to add or remove a saved take by number. Your team owns the selection. The checker reports missing or malformed data and timing gaps. It never scores an operator's technique.

```bash
python3 03_Data_Collection/inspect_dataset.py
python3 03_Data_Collection/inspect_dataset.py --export
```

Confirm `EXPORT` when exactly 50 distinct examples are selected. This builds a LeRobot dataset with RGB video, Parquet records, metadata and file checksums. The exported timeline uses a nominal 30 Hz grid. Separate host clock readings preserve timing differences. Inspect gaps before export.

## 05 · Training your first policy

After EXPORT, look inside `Data/team03/workshop01/exports/` for the version containing `meta/`, `data/`, `videos/` and `manifest.json`. Replace team03 with your own group. Eject the drive. Take the entire drive to the assigned RTX 4090 workstation, open the same SDK folder and open a terminal there.

```bash
bash Start_4090.sh
```

One launch checks the drive identity and file hashes, stages the exact export on the local SSD, runs the approved ACT preset, verifies the saved model and copies it back to the original USB. Leave the terminal open. The first GPU setup needs internet if the tutor has not prepared that user account. There is no need to log into a cloud service.

| Common preset | Value |
| --- | --- |
| Training selection | Exactly 50 distinct demonstrations |
| Model | LeRobot ACT with an ImageNet-initialised ResNet-18 |
| Batch and seed | 8 examples per update, seed 42 |
| Prediction | 30 targets, 1 s at the nominal 30 Hz |
| Optimiser | AdamW, learning rate 0.00001, weight decay 0.0001 |
| Training stop | 20,000 updates or 50 minutes of optimisation, whichever comes first |

Read the actual step count and stop reason. A timed run may save fewer updates. Staging, installation, model saving and verification are separate from the training ceiling. No specific accuracy or total wall time is guaranteed.

**Wait for USB MODEL VERIFIED.** Look for the following files. Never move only the weights.

```text
SO101_ACT_Workshop/
  Data/team03/workshop01/exports/<version>/
  Models/team03/
    current.json
    team03-<version>/
      model.safetensors
      config.json
      processing.json
      run.json
      checksums.json
```

If the drive fills up or disappears, keep the SSD result. On that GPU account reconnect the same USB and use `python3 04_Training/return_model.py` to retry just the copy. Re-running the launcher with a saved run also verifies the return without retraining. Never infer success from a partial directory.

## Return to your original arm

Eject safely and return the drive to the original bench. Close any practice or recording process. In the same folder, run the command below. The instructor must commission the physical station before a trial.

```bash
bash Deploy.sh
```

1. The loader checks the USB identity, team, dataset, model files and calibration. Check that the camera and object layout still match the recorded setup.
2. With the tutor present, type `CHECK`. The program reads the live RGB image and measured joints, displays a proposed action and reports latency without sending a target. Use `bash Deploy.sh --no-send` to stop here.
3. Check direction, initial pose and clearances. After tutor authorisation, the designated operator types `DEPLOY` for one supervised trial of up to 25 seconds. The program issues a short prefix of the predicted actions, then observes again. It never starts the next trial automatically. Follow the physical stop procedure if needed.
4. Record the actual outcome separately. Observe the cube after release before claiming a successful placement. Workshop 2 uses the same returned model for the formal challenge.

You can inspect a saved take without a robot using `python3 05_Deployment/predict.py --no-send --episode 0`. Live checks and recorded examples are distinct.

### Find your files

- `Data/team03/workshop01/takes/` holds raw takes. `selected.json` lists the student choices.
- `Models/team03/current.json` identifies the verified model. `run.json` describes training.
- `Station/` contains private station bindings and calibration. `State/` binds this USB and team. These folders stay out of Git.

### Learn more

[Original ACT paper](https://arxiv.org/abs/2304.13705) · [ACT authors' code](https://github.com/tonyzhaozh/act) · [LeRobot ACT](https://huggingface.co/docs/lerobot/act) · [LeRobot dataset structure](https://huggingface.co/blog/lerobot-datasets-v3) · [Rerun timelines](https://docs.rerun.io/dev/concepts/logging-and-ingestion/timelines/)

The SDK uses Hugging Face's LeRobot implementation of ACT. Read `Server/policy.py` for model inputs and scaling, and `Server/session.py` for the learning loop. The local runtime under `~/.cache/so101-lab/` includes the LeRobot source in `Runtime/lib/python3.12/site-packages/lerobot/`.

Copyright (c) 2026 Yang Taige. Original code uses the [MIT license](LICENSE). Course materials and original media are [separately protected](MEDIA_RIGHTS.md). Original demo videos may only be watched on the project website. Written permission is required for recording, copying, embedding or reuse, subject to applicable exceptions. [Third-party credits](THIRD_PARTY.md).
