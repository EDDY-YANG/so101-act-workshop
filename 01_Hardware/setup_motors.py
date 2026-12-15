"""Tutor only. Assign IDs on a new, unconfigured SO-101 motor set.

Do not use on a connected chain. The LeRobot wizard requests one specific
motor at a time. Confirm its physical label and gearing with your tutor.
"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main, station, confirm, require


def lesson(team, folder, args):
    from workshop.hardware import arm, paths
    cfg = station()
    paths(cfg)
    unit = arm(cfg, args.arm)
    require(not unit.calibration, "This arm has a saved calibration. Stop and consult the tutor.")
    # Unlike check_ports.py this WILL write motor IDs and communication settings.
    print("Only the individual motor named by the wizard may be connected.")
    confirm("SETUP " + args.arm)
    unit.setup_motors()


if __name__ == "__main__":
    main("setup_motors", lesson)
