"""Which data will reach our training host?

Exporting fixes the list of takes. A SHA-256 digest changes when the bytes change.
The remote host verifies its copy before accepting the job. No public Hub upload is made.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Check your team, host and selection before you type UPLOAD.
    from workshop.remote import run
    run("upload_dataset", team, folder)


if __name__ == "__main__":
    main("upload_dataset", lesson)
