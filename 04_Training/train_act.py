"""How does ACT learn from your actions?

Read the class settings first. Only the assigned host performs the parameter updates.
Server/session.py contains the loop. Server/policy.py shows the input, output and scaling.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Record the job ID. Type TRAIN only once and use the monitor to reconnect.
    from workshop.remote import run
    run("train_act", team, folder)


if __name__ == "__main__":
    main("train_act", lesson)
