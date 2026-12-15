"""Can a stored program react to a moved cube?

A waypoint is a previously marked set of joint positions. No coordinates are built in.
Review the taught poses with a tutor. N advances one point. The camera is for observation only.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Use an empty, clear bench. Observe what sets the next target. Q exits.
    from workshop.hardware import paths, practice
    from workshop.main import station
    config = station()
    paths(config)
    practice("programmed_motion", config, folder)


if __name__ == "__main__":
    main("programmed_motion", lesson)
