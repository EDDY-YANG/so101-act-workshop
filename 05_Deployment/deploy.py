"""Return to the labelled student bench. An explicit start is required for motion.

The live check reads a new camera frame and measured arm positions. It
does not command motion. The supervising tutor may end the session there.
The control loop is in workshop/deployment.py so it can be reviewed separately.
"""
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main, station


def lesson(team, folder, args):
    from workshop.inference import ready
    from workshop.deployment import supervised_trial

    # Step 1. Check that the model came back with our own 50 demonstrations.
    model, scaling, run = ready(folder)

    # Step 2. Check the live inputs. If approved, run just one supervised trial.
    supervised_trial(folder, station(), model, scaling, args.no_send)


if __name__ == "__main__":
    main("deploy", lesson)
