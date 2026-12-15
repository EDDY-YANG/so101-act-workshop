"""How do we calibrate the follower?

Tutor operation. This writes calibration to the controller and a local file.
The motor encoder measures position. Calibration relates that reading to the joint reference.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Check the physical label and support the arm before following the manufacturer's instructions.
    from workshop.hardware import calibrate
    from workshop.main import station
    calibrate(station(), "follower")


if __name__ == "__main__":
    main("calibrate_follower", lesson)
