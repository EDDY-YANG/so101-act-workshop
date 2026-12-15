"""Read the job record on this GPU computer after an interruption.

During training keep the original terminal open. It prints loss every 100 updates.
Students normally run bash Start_4090.sh once. These named stages make the
data path easy to follow and allow a tutor to investigate a failed transfer.
"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # team and folder come from the same approved USB volume.
    from workshop.transfer import monitor
    monitor(team, folder)


if __name__ == "__main__":
    main("monitor_training", lesson)
