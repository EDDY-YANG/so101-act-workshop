# Sources and rights

Original educational software © 2026 Yang Taige. See [LICENSE](LICENSE) and [media terms](MEDIA_RIGHTS.md).

### Assembly photographs

The [photo credits](https://eddy-yang.github.io/so101-act-workshop/sources.html) list the pinned revisions. The photos are unmodified. The website draws its own interactive labels over the originals.

- Joint sequence and end tools from [rigbetellabs/S0101](https://github.com/rigbetellabs/S0101/tree/4ecae6c27c32e33101e3908455ee7f6f9ccb8099/images), contributed by VI-NAYAK29. [Apache 2.0 and notices](docs/assets/assembly/RigBetel-LICENSE.txt).
- Kit photograph by [Ted Trinh](https://github.com/Tedprogrammer/SO-101-Build-Log/tree/17d25cfcc99b28180ef6831eb3dc94e98d705a13/images). Copyright (c) 2026 Ted Trinh. [MIT](docs/assets/assembly/Kit-LICENSE.txt).
- Complete arms and camera mounts from [TheRobotStudio](https://github.com/TheRobotStudio/SO-ARM100/tree/141aea7bcac2744d92998e30268c413202a56f96/media). Overhead bracket by Conor McGartoll and Philip Fung. [Apache 2.0](docs/assets/SO101-LICENSE.txt).
- Reference postures and cable routing from [Hugging Face LeRobot](https://github.com/huggingface/lerobot/tree/42bf1e8b9df3d38b3898b24e46b5e0386910c466/media/so101). Copyright 2024 The Hugging Face team. [Apache 2.0 and notices](docs/assets/assembly/LeRobot-LICENSE.txt).

### Software, teaching diagrams and data

- [LeRobot](https://github.com/huggingface/lerobot/tree/v0.7.1), Hugging Face and contributors, Apache-2.0. The SDK uses LeRobot's SO-101 classes, dataset tools and ACT implementation. The [original ACT work](https://arxiv.org/abs/2304.13705) is by Tony Z. Zhao, Vikash Kumar, Sergey Levine and Chelsea Finn. Their [original repository](https://github.com/tonyzhaozh/act) is linked for study.
- The SO-101 pair rendering adapts [TheRobotStudio SO-ARM100 simulation assets](https://github.com/TheRobotStudio/SO-ARM100/tree/141aea7bcac2744d92998e30268c413202a56f96/Simulation/SO101). The teaching rendering uses a new scene, colors and pixel treatment. [Apache-2.0 license](docs/assets/SO101-LICENSE.txt). No CAD source meshes are included.
- The illustrations depict hardware and concepts. They are not performance evidence. Third-party names and marks belong to their owners. This is independent teaching material by Yang Taige.
- The Ubuntu archive includes a portable [CPython distribution](https://github.com/astral-sh/python-build-standalone), [PyTorch](https://pytorch.org/), [Rerun](https://rerun.io/), [OpenCV](https://opencv.org/), [PyAV](https://pyav.org/), [FFmpeg](https://ffmpeg.org/) components and dependencies. See [runtime versions](tools/runtime.lock), the package-specific notices, licenses and metadata under `Runtime/lib/python3.12/site-packages` and CPython license files. Third-party terms take precedence for their respective components. Python entry point launch paths were adjusted for relocation. The CUDA trainer uses separately installed upstream components.
- Offline validation uses episode 0 of [zaringleb/pick_cube_homelab_so101](https://huggingface.co/datasets/zaringleb/pick_cube_homelab_so101/tree/ea3df08b283188a77653d90585567085d97a215a) under Apache-2.0. The source episode is not included in the SDK. Selected classroom stills, a gripper chart and a Rerun screenshot on the course site illustrate the original record. The recording and derived extracts retain Apache-2.0 rights. Its top camera tests transport and decoding, not bench geometry.
