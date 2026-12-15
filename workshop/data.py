"""One take = camera frames, feedback, requested motion, applied targets and times.

The human chooses what counts. A keyboard decision never turns into a sensor value.
The original measured times remain available even after fixed-rate LeRobot export.
"""
import hashlib
import os
import time
from pathlib import Path

import cv2
import numpy as np

from .main import confirm, digest, read, require, write
from .drive import require_original

JOINTS = ("shoulder_pan", "shoulder_lift", "elbow_flex", "wrist_flex", "wrist_roll", "gripper")
KEYS = [name + ".pos" for name in JOINTS]
CLOCKS = ["camera_received", "feedback_received", "leader_read", "command_sent"]
IMAGE = "observation.images.front"
FPS = 30
COUNT = 50


def viewer(label, save=None):
    """Rerun reads our samples. It never opens a second camera or moves a motor."""
    import rerun as rr
    import rerun_cli
    rr.init("SO101_" + label)
    if save is not None:
        rr.save(str(save))
    else:
        require(os.getenv("DISPLAY") or os.getenv("WAYLAND_DISPLAY"),
                "A desktop session is needed. For saved data, use --save-rrd.")
        exe = Path(rerun_cli.__file__).with_name("rerun")
        rr.spawn(memory_limit="15%", executable_path=str(exe))
    return rr


def show(rr, seconds, bgr, state=None, target=None, all_joints=False):
    """OpenCV stores blue first. Convert to RGB once for display."""
    rr.set_time("elapsed", duration=float(seconds))
    rr.log("front", rr.Image(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)).compress(jpeg_quality=85))
    if state is None:
        return
    # Show every joint in review. Keep the live preview light during control.
    for i in (range(6) if all_joints else [5]):
        rr.log(f"{JOINTS[i]}/measured", rr.Scalars(float(state[i])))
        if target is not None:
            rr.log(f"{JOINTS[i]}/target", rr.Scalars(float(target[i])))


def indices(folder):
    path = folder / "selected.json"
    values = read(path) if path.exists() else []
    require(isinstance(values, list) and all(type(i) is int and i >= 0 for i in values)
            and len(set(values)) == len(values) <= COUNT, "Invalid selection.")
    return values


def toggle(folder, index):
    require(take(folder, index).is_file(), "No such demonstration.")
    items = indices(folder)
    if index in items:
        items.remove(index)
    else:
        require(len(items) < COUNT, "Deselect one take before adding another.")
        items.append(index)
    write(folder / "selected.json", sorted(items))
    print(f"Selected {len(items)}/{COUNT}   {sorted(items)}")


def take(folder, index):
    require(index >= 0, "Episode numbers start at zero.")
    return folder / "takes" / f"{index:06d}.npz"


def save_take(folder, rows, station_id, task):
    """Write only AFTER a take ends. Keep rejected attempts separate from selection."""
    require(rows, "No frames recorded.")
    ip = folder / "takes"
    ip.mkdir(exist_ok=True)
    index = max((int(f.stem) for f in ip.glob("*.npz")), default=-1) + 1
    path = take(folder, index)
    images, clocks, states, leaders, applied = zip(*rows)
    # Each JPEG is a different size. Store offsets so we never need Python pickle.
    offsets = np.cumsum([0] + [len(x) for x in images], dtype=np.int64)
    with path.with_suffix(".partial").open("xb") as f:
        np.savez(f, pixels=np.concatenate(images), offsets=offsets,
                 clocks=np.asarray(clocks, dtype=np.int64), state=np.asarray(states, dtype="f4"),
                 requested=np.asarray(leaders, dtype="f4"), action=np.asarray(applied, dtype="f4"),
                 identity=station_id, task=task)
    os.replace(path.with_suffix(".partial"), path)
    print(f"Saved take {index}. {len(rows)} frames. Elapsed {(clocks[-1][0]-clocks[0][0])/1e9:.2f} s.")
    return index


def frame(d, i):
    left, right = d["offsets"][i:i+2]
    image = cv2.imdecode(d["pixels"][left:right], cv2.IMREAD_COLOR)
    require(image is not None and image.shape == (480, 640, 3), f"Bad RGB frame {i}.")
    return image


def load(path):
    require(path.is_file(), f"Missing take {path.name}.")
    with np.load(path, allow_pickle=False) as z:
        d = dict(z)
    n = len(d["state"])
    require(n >= 2, "Need at least two frames.")
    for key in ("state", "requested", "action"):
        require(d[key].shape == (n, 6) and np.isfinite(d[key]).all(), f"Bad {key}.")
    require(d["clocks"].shape == (n, 4) and np.all(np.diff(d["clocks"], axis=0) > 0)
            and np.all(np.diff(d["clocks"], axis=1) >= 0), "Non-monotonic host time.")
    off = d["offsets"]
    require(len(off) == n+1 and off[0] == 0 and off[-1] == len(d["pixels"])
            and (np.diff(off) > 0).all(), "Broken image index.")
    return d


def visualize(folder, args):
    """Inspect a take on the real acquisition timeline without a connected robot."""
    d = load(take(folder, args.episode))
    target = folder / f"take-{args.episode}-{time.time_ns()}.rrd" if args.save_rrd else None
    rr = viewer("review", target)
    for i, (camera, feedback, leader, sent) in enumerate(d["clocks"]):
        start = d["clocks"][0, 0]
        show(rr, (camera-start)/1e9, frame(d, i))
        for label, t, key in [("measured", feedback, "state"), ("requested", leader, "requested"),
                              ("target", sent, "action")]:
            rr.set_time("elapsed", duration=(t-start)/1e9)
            for j, name in enumerate(JOINTS):
                rr.log(f"{name}/{label}", rr.Scalars(float(d[key][i, j])))
    rr.disconnect()
    print(target or "Scrub the elapsed timeline in Rerun.")


def export(folder, items, root):
    """Convert only the confirmed selection into a native LeRobot v3 dataset."""
    from lerobot.datasets.lerobot_dataset import LeRobotDataset
    from lerobot.configs.video import RGBEncoderConfig
    vector = {"dtype": "float32", "shape": (6,), "names": KEYS}
    features = {
        IMAGE: {"dtype": "video", "shape": (480, 640, 3), "names": ["height", "width", "channels"]},
        "observation.state": vector, "action": vector.copy(),
        "host_time_ns": {"dtype": "int64", "shape": (4,), "names": CLOCKS},
    }
    ds = LeRobotDataset.create("workshop/so101", root=root, fps=FPS, robot_type="so101_follower",
                               features=features, video_backend="pyav", streaming_encoding=True,
                               rgb_encoder=RGBEncoderConfig(vcodec="h264", preset="veryfast"),
                               encoder_drop_on_full=False, encoder_threads=2)
    try:
        for index in items:
            d = load(take(folder, index))
            for i, clock in enumerate(d["clocks"]):
                # LeRobot generates its own frame-index clock. Preserve measured host times too.
                ds.add_frame({IMAGE: cv2.cvtColor(frame(d, i), cv2.COLOR_BGR2RGB),
                              "observation.state": d["state"][i], "action": d["action"][i],
                              "host_time_ns": clock, "task": str(d["task"])})
            ds.save_episode()
            print("Exported", index, flush=True)
    finally:
        ds.finalize()
    info = read(root / "meta/info.json")
    require(info["total_episodes"] == len(items), "Incomplete export.")


def inspect_dataset(folder, args):
    items = indices(folder)
    require(items, "Select a saved take in record.py first.")
    ids, sources, count = set(), {}, 0
    for i in items:
        path = take(folder, i)
        d = load(path)
        ids.add((str(d["identity"]), str(d["task"])))
        n = len(d["state"])
        for k in range(n):
            frame(d, k)
        delta = np.diff(d["clocks"][:, 0]) / 1e9
        print(f"Take {i:03d}  {n:4d} frames  {1/delta.mean():5.1f} Hz  longest gap {1000*delta.max():.1f} ms")
        count += n
        sources[str(i)] = digest(path)
    require(len(ids) == 1, "Different stations, calibrations or tasks in the selection.")
    require(len(set(sources.values())) == len(items), "A take was copied twice.")
    print(f"{len(items)}/{COUNT} selected  •  {count} frames. Check timing and task quality in Rerun.")
    if not args.export:
        return
    require(len(items) == COUNT, "Select exactly 50 distinct takes before export.")
    require_original()
    confirm("EXPORT")
    dataset_id = hashlib.sha256(str(sources).encode()).hexdigest()[:16]
    root = folder / "exports" / dataset_id
    root.parent.mkdir(exist_ok=True)
    if not root.exists():
        stage = root.with_name(dataset_id + f"-building-{time.time_ns()}")
        export(folder, items, stage)
        files = {p.relative_to(stage).as_posix(): digest(p) for p in stage.rglob("*") if p.is_file()}
        write(stage / "manifest.json", {"id": dataset_id, "takes": sources, "files": files})
        stage.rename(root)
    write(folder / "export.json", {"id": dataset_id, "manifest": digest(root / "manifest.json")})
    print("Ready for upload:", root)
