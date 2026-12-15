"""Can another computer reopen our policy?

Load the local model on the CPU and read its verified run information.
The saved scaling rules turn model outputs back into joint and gripper targets.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Check the job ID and update count against your training record.
    from workshop.inference import offline
    offline(folder, args)


if __name__ == "__main__":
    main("load_model", lesson)
