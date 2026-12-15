"""Which devices can Linux see?

Read directory entries and USB names without sending motor commands.
Two controller boards can look alike. Neither port number tells you its role.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Match the two physical labels with the list before moving on.
    from workshop.hardware import devices
    devices()


if __name__ == "__main__":
    main("check_devices", lesson)
