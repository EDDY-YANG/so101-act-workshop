"""Who chooses the next target?

The leader supplies five joint angles and a gripper opening. The follower reports its measured pose.
The shared practice loop compares the two before any target is sent. Rerun shows both signals.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Watch the gripper tracks. P marks a pose for the separate programmed exercise. Q exits.
    from workshop.hardware import paths, practice
    from workshop.main import station
    config = station()
    paths(config)
    practice("teleoperate", config, folder)


if __name__ == "__main__":
    main("teleoperate", lesson)
