"""Which arm teaches and which arm follows?

Use --setup with a tutor once to bind physical labels to stable Linux paths.
Normal runs only display the mapping. A saved file alone cannot prove calibration.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Look for different resolved paths and a calibration file for each arm.
    from workshop.hardware import assign, paths, CAL
    from workshop.main import station
    if args.setup:
        return assign()
    config = station()
    paths(config)
    for role in ("leader", "follower"):
        file = CAL / (config["station"] + "_" + role + ".json")
        print(role, "local calibration present" if file.exists() else "ask the TA to calibrate")


if __name__ == "__main__":
    main("identify_arms", lesson)
