"""Shared ACT math for the teacher's server and the student's CPU.

Images are RGB in [0,1]. Joint order and units never change inside the model.
Preprocessing stays explicit so that learners can inspect each transformation.
"""
import json
from pathlib import Path

import torch
from lerobot.configs.types import FeatureType, PolicyFeature
from lerobot.policies.act.configuration_act import ACTConfig
from lerobot.policies.act.modeling_act import ACTPolicy
from safetensors.torch import load_model, save_model

CAMERA = "observation.images.front"
STATE = "observation.state"
ACTION = "action"


def build(device, chunk, pretrained=False):
    """One RGB image and six readings in. A sequence of six targets per step out."""
    cfg = ACTConfig(
        input_features={CAMERA: PolicyFeature(FeatureType.VISUAL, (3, 480, 640)),
                        STATE: PolicyFeature(FeatureType.STATE, (6,))},
        output_features={ACTION: PolicyFeature(FeatureType.ACTION, (6,))},
        chunk_size=chunk, n_action_steps=chunk, device=device, push_to_hub=False,
        pretrained_backbone_weights="ResNet18_Weights.IMAGENET1K_V1" if pretrained else None,
    )
    return ACTPolicy(cfg).to(device)


def statistics(meta):
    """Fit joint scaling on selected training frames only. Use standard RGB scaling."""
    stats = {CAMERA: {"mean": [0.485, 0.456, 0.406], "std": [0.229, 0.224, 0.225]}}
    for key in (STATE, ACTION):
        stats[key] = {k: torch.as_tensor(meta.stats[key][k]).flatten().tolist() for k in ("mean", "std")}
    return stats


def scale(x, stats, key, inverse=False):
    shape = (1, 3, 1, 1) if key == CAMERA else (6,)
    mean = x.new_tensor(stats[key]["mean"]).reshape(shape)
    std = x.new_tensor(stats[key]["std"]).reshape(shape).clamp_min(1e-6)
    return x * std + mean if inverse else (x - mean) / std


def prepare(batch, stats, device, training):
    """Only the training branch sees future targets. Exclude padded steps from loss."""
    obs = {k: scale(batch[k].float().to(device), stats, k) for k in (CAMERA, STATE)}
    if training:
        obs[ACTION] = scale(batch[ACTION].float().to(device), stats, ACTION)
        obs["action_is_pad"] = batch["action_is_pad"].bool().to(device)
    return obs


def save(model, folder, stats, run):
    folder.mkdir()
    # Only the policy and its decoding rules travel back to the student.
    save_model(model, str(folder / "model.safetensors"))
    model.config.save_pretrained(folder)
    for filename, obj in (("processing", stats), ("run", run)):
        (folder / f"{filename}.json").write_text(json.dumps(obj, indent=2, allow_nan=False))


def load(folder):
    run = json.loads((folder / "run.json").read_text())
    stats = json.loads((folder / "processing.json").read_text())
    # The saved weights already contain the visual backbone. Loading must work offline.
    model = build("cpu", run["chunk_size"])
    load_model(model, str(folder / "model.safetensors"), strict=True, device="cpu")
    return model.eval(), stats, run


@torch.inference_mode()
def predict(model, stats, batch):
    x = prepare(batch, stats, "cpu", training=False)
    y = scale(model.predict_action_chunk(x), stats, ACTION, inverse=True)
    if tuple(y.shape[1:]) != (model.config.chunk_size, 6) or not torch.isfinite(y).all():
        raise ValueError("Bad action chunk")
    return y
