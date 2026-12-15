"""Set a reference for one SO-101 arm, under tutor supervision.

Zero calibration maps encoder counts to joint coordinates. It does not
command a move to zero. Support the links before working with torque off.
"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main, station


def lesson(team, folder, args):
    from workshop.hardware import calibrate
    # The arm label selects a separate LeRobot calibration file.
    # Follow the printed reference pose and record each usable range.
    calibrate(station(), args.arm)


if __name__ == "__main__":
    main("zero_calibration", lesson)
