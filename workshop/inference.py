"""Inspect a downloaded model without opening any real device."""
import cv2
import torch

from .data import frame, load, take, KEYS
from .main import read, require
from Server import policy


def offline(folder, args):
    bundle = read(folder / "model.json")
    root = folder / "models" / bundle["job"]
    model, stats, run = policy.load(root)
    require(run["job"] == bundle["job"] and run["joints"] == KEYS, "Wrong model or joint order.")
    print("Model", run["job"], "actual updates", run["steps"], "ACT chunk", run["chunk_size"])
    if not hasattr(args, "episode"):
        return
    example = load(take(folder, args.episode))
    # Use a real saved observation, never future frames or the recorded action.
    rgb = cv2.cvtColor(frame(example, 0), cv2.COLOR_BGR2RGB)
    batch = {policy.CAMERA: torch.from_numpy(rgb).permute(2, 0, 1).float()[None] / 255,
             policy.STATE: torch.from_numpy(example["state"][:1])}
    chunk = policy.predict(model, stats, batch)[0]
    print("Offline check. No hardware opened. Not a task-success test.")
    print("Current:", batch[policy.STATE][0].tolist())
    print("First proposed target:", chunk[0].tolist())
    print("Predicted targets:", tuple(chunk.shape))
