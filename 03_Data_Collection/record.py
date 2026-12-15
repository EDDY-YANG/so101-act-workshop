"""What should we keep from one demonstration?

Enter starts or ends a take. Keep only the intended movement between the two presses.
S selects it for training. R keeps it unselected. C resumes after alignment. Q exits.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # A number identifies a take even if it is not selected. Choose exactly 50 as a team.
    from workshop.data import indices, toggle
    from workshop.hardware import paths, practice
    from workshop.main import station, require
    print("Selected take numbers:", indices(folder))
    if (folder / "takes").exists():
        require(args.resume, "Existing takes. Run record.py --resume.")
    if args.resume:
        # Change membership without deleting or rewriting the original recordings.
        while input("M to manage selection, Enter to continue > ").lower() == "m":
            toggle(folder, int(input("Toggle take number > ")))
            if input("Q to exit or Enter to continue > ").lower() == "q":
                return
    config = station()
    paths(config)
    practice("record", config, folder)


if __name__ == "__main__":
    main("record", lesson)
