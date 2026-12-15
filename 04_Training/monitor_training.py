"""How do we know the model is learning?

Use the same job ID. This program only reads status every ten seconds.
Steps count parameter updates. L1 measures prediction error on valid targets.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Compare steps and loss. Only a saved model is ready for download. Ctrl+C stops watching.
    from workshop.remote import run
    run("monitor_training", team, folder)


if __name__ == "__main__":
    main("monitor_training", lesson)
