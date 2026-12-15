"""Offline file-format test, isolated from class folders. Never opens an arm.

Call with a downloaded copy of zaringleb/pick_cube_homelab_so101 episode 0.
The public data has one shared timestamp and one action per row, not four
independent clock readings or a separate pre-limit command. This fixture
broadcasts those two source fields for the serialization test only. It
cannot test hardware timing, the Leader bus, clipping or task success.
"""
from pathlib import Path
import sys
import hashlib
from types import SimpleNamespace

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop import data
from workshop.main import require
import cv2
import numpy as np
import pyarrow.parquet as pq
from lerobot.datasets.lerobot_dataset import LeRobotDataset


def test_public_episode(source, out):
    out.mkdir(exist_ok=False)
    files = {"one.mp4": "2f903cb35fabe0ade2d9ae6da43e39c317c06bb839d21b037fb0ce52515c1b97",
             "one.parquet": "5f5552d5bf2a4b08a34e082f73537c5ea0be6227a991de5a8b02e00874ea32be"}
    for name, ref in files.items():
        require(hashlib.sha256((source / name).read_bytes()).hexdigest() == ref, "Wrong fixture revision")
    table = pq.read_table(source / "one.parquet")
    stream = cv2.VideoCapture(str(source / "one.mp4"))
    samples = []
    for item in table.to_pylist():
        ok, bgr = stream.read()
        require(ok, "Missing image")
        ns = round(item["timestamp"] * 1e9)
        ok, jpeg = cv2.imencode(".jpg", bgr)
        require(ok, "Corrupt image")
        samples.append((jpeg, [ns]*4, item["observation.state"], item["action"], item["action"]))
    require(len(samples) == 533 and not stream.read()[0], "Frame mismatch")
    stream.release()
    data.save_take(out, samples, ["OFFLINE TEST ONLY", "one source timestamp/action per row"],
                   "Pick up the cube")
    data.toggle(out, 0)
    data.inspect_dataset(out, SimpleNamespace(export=False))
    try:
        data.inspect_dataset(out, SimpleNamespace(export=True))
    except ValueError as error:
        require("50" in str(error), "Unexpected error")
        print("Blocked incomplete class selection.")
    else:
        raise AssertionError("A single demonstration cannot enter class training")
    data.visualize(out, SimpleNamespace(episode=0, save_rrd=True))
    data.export(out, [0], out / "dataset")
    ds = LeRobotDataset("workshop/so101", root=out / "dataset", video_backend="pyav")
    require(len(ds) == 533 and ds.num_episodes == 1, "Round trip lost frames")
    for i in (0, 266, 532):
        obs = ds[i]
        np.testing.assert_allclose(obs["observation.state"].numpy(), samples[i][2])
        np.testing.assert_allclose(obs["action"].numpy(), samples[i][3])
        require(tuple(obs[data.IMAGE].shape) == (3, 480, 640), "Image shape changed")
    print("Verified 533 frames and 3 decoded state/action/image samples.")


if __name__ == "__main__":
    test_public_episode(Path(sys.argv[1]), Path(sys.argv[2]))
