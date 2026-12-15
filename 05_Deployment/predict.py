"""What will the model predict for a saved observation?

Use --no-send --episode 0. The inputs are a saved RGB frame and six measured positions.
An action chunk contains K rows of six targets. The original action is hidden from inference.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # No robot is connected. A prediction on a saved example is not a physical test.
    from workshop.inference import offline
    offline(folder, args)


if __name__ == "__main__":
    main("predict", lesson)
