"""What happened when the fingers closed?

The number after --episode identifies a saved take. No motors or camera are opened.
Each image and measurement is plotted at its own host time in Rerun.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Compare requested, target and measured values. Use the picture to decide whether the cube lifted.
    from workshop.data import visualize
    print("Reopening take", args.episode)
    visualize(folder, args)


if __name__ == "__main__":
    main("visualize", lesson)
