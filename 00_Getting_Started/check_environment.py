"""Can this computer open our lab?

The shell launcher has already checked and extracted the local Python runtime.
A team number chooses a folder. This step never contacts a robot.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Check which Python and PyTorch versions appear on your screen.
    from workshop.main import environment
    environment(args)


if __name__ == "__main__":
    main("check_environment", lesson)
