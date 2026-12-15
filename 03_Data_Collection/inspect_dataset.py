"""Are the 50 selected demonstrations readable?

The checker decodes every image and checks six feedback values and six targets per frame.
It reports gaps in time. Your team decides which examples are useful.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Use --export after review. The program creates a LeRobot dataset and a file manifest.
    from workshop.data import inspect_dataset, indices
    print("Selected takes:", indices(folder))
    inspect_dataset(folder, args)


if __name__ == "__main__":
    main("inspect_dataset", lesson)
