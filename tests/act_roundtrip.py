"""Offline architecture test on one public, recorded episode. No parameter updates."""
from pathlib import Path
import sys
import tempfile
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import workshop  # Select the same cached interpreter as the other lessons.
import torch
from torch.utils.data import DataLoader
from lerobot.datasets.lerobot_dataset import LeRobotDataset
from Server import policy


def verify(path):
    torch.manual_seed(123)
    data = LeRobotDataset("workshop/so101", root=path, video_backend="pyav",
                          delta_timestamps={"action": [i / 30 for i in range(30)]})
    batch = next(iter(DataLoader(data, batch_size=1)))
    stats = policy.statistics(data.meta)
    model = policy.build("cpu", 30).eval()
    with torch.no_grad():
        loss, _ = model(policy.prepare(batch, stats, "cpu", training=True))
        assert torch.isfinite(loss)
        before = policy.predict(model, stats, batch)
    with tempfile.TemporaryDirectory() as temp:
        folder = Path(temp) / "model"
        policy.save(model, folder, stats, {"chunk_size": 30, "steps": 0})
        copy, stats, run = policy.load(folder)
        after = policy.predict(copy, stats, batch)
        torch.testing.assert_close(before, after, rtol=0, atol=0)
    print(f"ACT on {len(data)} real source frames • finite objective • {tuple(after.shape)}")
    print("CPU reload is bit-exact. Random initialization. No training, no task evaluation.")


if __name__ == "__main__":
    verify(Path(sys.argv[1]))
