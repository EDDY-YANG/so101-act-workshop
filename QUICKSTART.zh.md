# SO-101 学生上机卡 ｜ U 盘版

[采购清单、规格和单价](https://eddy-yang.github.io/so101-act-workshop/prices.html?zh) · [班级价格表](docs/assets/workshop/Prices.csv) · [单组装配清单](docs/assets/workshop/BOM.csv)

断网时直接用浏览器打开 U 盘里的 `docs/index.html` 进入分章教程，或打开 `docs/deck.html` 阅读本版 99 页完整课件。已发行的旧 SDK 保留发行时的课件。新版[导论 12 页](https://eddy-yang.github.io/so101-act-workshop/slides.html?intro)和[完整课堂 99 页](https://eddy-yang.github.io/so101-act-workshop/slides.html)的第 4 页是[物料表](https://eddy-yang.github.io/so101-act-workshop/#kit)，第 10 页是[入桶仿真和三维工位](https://eddy-yang.github.io/so101-act-workshop/#station)。离线网页用静态图。在线仿真展示固定轨迹，实际评分在 Workshop 2 用同一组 20 个起点进行，每个位置一次。GPU 主机须在课前完成环境缓存。

**只带一只本组 U 盘，往返两个工位。** 建议使用 32 GB 或更大的 exFAT 或 ext4 U 盘，并提前按实际录制时长检查容量。不要为了上课格式化已有数据的盘。

## 1　学生自己的 Ubuntu 主机

下载 [Ubuntu 22.04 教学包](https://github.com/EDDY-YANG/so101-act-workshop/releases/latest/download/SO101_ACT_Workshop_Ubuntu22_x86_64.tar.gz)，直接解压到 U 盘。不要只下载源码 ZIP。进入 U 盘里的 `SO101_ACT_Workshop`，右键选择在终端中打开。

```bash
bash Start_Ubuntu.sh
```

首次运行把内置 Python 装载到本机用户缓存。确认挂载路径和 UUID 后输入 `USE USB` 和组号。数据留在这只 U 盘上。助教带领完成装配、分配设备和标定。串口检查、零位参考和 RGB 画面对应以下文件。

```bash
python3 01_Hardware/check_ports.py
python3 01_Hardware/identify_arms.py
python3 01_Hardware/check_camera.py
```

首次组装后，助教才按需调用 `python3 01_Hardware/zero_calibration.py --arm follower` 和 `python3 01_Hardware/zero_calibration.py --arm leader`。这两条命令写入标定，日常上课不用重复操作。先按[第一章](https://eddy-yang.github.io/so101-act-workshop/#hardware)核对硬件。相机预览结束后在终端按 Q。

逐个运行下列程序。每次只开一个控制程序。遥操作时由一人控制，一人负责观察工作区和现场停机。先在老师指导下练习，退出后才进入录制。

```bash
python3 02_Teleoperation/teleoperate.py
python3 03_Data_Collection/record.py
python3 03_Data_Collection/visualize.py --episode 0
python3 03_Data_Collection/record.py --resume
python3 03_Data_Collection/inspect_dataset.py --export
```

Enter 开始和结束录制，S 选入，R 保留但不选入，姿态对齐后 C 继续，回合间 Q 退出。续录前可按 M 管理清单。自主选满 50 条后确认 `EXPORT`。以第 3 组为例，检查 `Data/team03/workshop01/exports/` 下有本次版本，以及 `meta`、`data`、`videos` 和 `manifest.json`。等终端返回后在文件管理器安全弹出整只 U 盘。

## 2　装有 RTX 4090 的 Ubuntu 22.04 主机

插入同一只 U 盘，进入同一个 `SO101_ACT_Workshop` 文件夹，右键打开终端。只运行这一行。

```bash
bash Start_4090.sh
```

保留终端和 U 盘。程序检查数据后复制到 SSD，在分配的 4090 上训练，再自动写回权重、配置、预处理参数、训练记录和校验文件。每组 Batch 8，目标 20,000 步，预测 30 步，AdamW 学习率 0.00001。优化阶段最多 50 分钟，数据检查、准备环境、复制、保存和模型重载单独计时。课前请助教预热 GPU 电脑。

只有看到 **USB MODEL VERIFIED**，并在 `Models/team03/` 看到 `current.json` 与本次模型目录后才安全弹出。打开模型目录可见 `model.safetensors`。达到时间上限的模型会标明 `time_limit` 和实际更新次数。写回失败时保留 SSD 上的结果，回原 GPU 电脑使用 `python3 04_Training/return_model.py`，不要重新训练。

## 3　回到原学生机

插回原 U 盘，使用原执行臂、原相机和原标定。先关闭录制和遥操作程序，进入同一目录。

```bash
bash Deploy.sh
```

先读回权重和配置，核对数据集、设备与关节定义。输入 `CHECK` 只读取现场图像和实际状态并计算动作。现场负责人检查工位、起始姿态、停机装置及预测方向后，由指定操作者输入 `DEPLOY` 才开始一次真机尝试。只需检查预测时用 `bash Deploy.sh --no-send`。遇到异常按现场规程停机，软件退出键不能替代实体停机措施。

[完整英文步骤](README.md) · [助教准备](TUTOR.md) · [已验证与待实测范围](VERIFICATION.md)
