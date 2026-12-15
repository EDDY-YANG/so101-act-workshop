"""Which policy belongs to your team?

The run record links the saved model to the exact manifest you uploaded.
Download the learned weights together with their input scaling and ACT configuration.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # The file checksums and run ID must agree before the model is marked ready.
    from workshop.remote import run
    run("download_model", team, folder)


if __name__ == "__main__":
    main("download_model", lesson)
