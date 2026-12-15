"""Check the USB manifest and copy the selected 50 takes to local SSD.

The copy travels only to this computer. It is checked before any training starts.
Students normally run bash Start_4090.sh once. These named stages make the
data path easy to follow and allow a tutor to investigate a failed transfer.
"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # team and folder come from the same approved USB volume.
    from workshop.transfer import stage
    stage(team, folder)


if __name__ == "__main__":
    main("stage_dataset", lesson)
