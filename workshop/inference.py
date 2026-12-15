"""Use only the current image and feedback, never future actions."""
import cv2
import torch

from .data import frame, load, take
from .drive import require_original
from .main import ROOT, read, digest, require
from .transfer import identifiers, validate_model
from Server import policy


def ready(folder):
    require_original()
    team = folder.parent.name
    job, fingerprint, _ = identifiers(team, folder)
    models = ROOT / "Models" / team
    current = read(models / "current.json")
    require(current["job"] == job and current["dataset_sha256"] == fingerprint, "Wrong model selection.")
    path = models / job
    require(digest(path / "checksums.json") == current["checksums"], "Model checksum record changed.")
    run = validate_model(path, job, fingerprint)
    print("Model:", job, "updates:", run["steps"], "stop reason:", run["stop_reason"])
    return policy.load(path)


def inputs(image, state):
    """OpenCV BGR to float RGB. Batch one image and six live joint readings."""
    rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    return {policy.CAMERA: torch.from_numpy(rgb).permute(2, 0, 1).float()[None] / 255,
            policy.STATE: torch.as_tensor(state, dtype=torch.float32).reshape(1, 6)}


def observation(folder, episode):
    d = load(take(folder, episode))
    return inputs(frame(d, 0), d["state"][0])


def offline(folder, args):
    model, stats, _ = ready(folder)
    if not hasattr(args, "episode"):
        return
    batch = observation(folder, args.episode)
    chunk = policy.predict(model, stats, batch)[0]
    print("Saved example only. No hardware opened.")
    print("Current:", batch[policy.STATE][0].tolist())
    print("First proposed target:", chunk[0].tolist())
    print("Predicted targets:", tuple(chunk.shape))
