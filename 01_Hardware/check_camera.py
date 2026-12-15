"""Can you see the full task?

Only the camera is opened. It must show the fingertips, cube and container.
OpenCV gives us one frame at a time. Rerun arranges them on an elapsed-time axis.
"""
from pathlib import Path
import sys

# All lessons share the same SDK. The imports work from any working directory.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from workshop.main import main


def lesson(team, folder, args):
    # Watch the live picture. Press Q in this terminal to close the camera.
    import time
    from workshop.hardware import camera, picture, keyboard, paths
    from workshop.main import station
    from workshop.data import show, viewer
    config = station()
    paths(config)
    rr = viewer("camera")
    print("Press Q here to finish the preview.")
    with camera(config) as source, keyboard() as key:
        start = time.monotonic()
        while key() != "q":
            image = picture(source)
            show(rr, time.monotonic() - start, image)
            time.sleep(0.08)
    rr.disconnect()


if __name__ == "__main__":
    main("check_camera", lesson)
