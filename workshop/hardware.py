"""One process owns both buses. Calibration, writing targets and preview are separate."""
from contextlib import contextmanager, ExitStack
from pathlib import Path
import os
import select
import sys
import termios
import time
import tty

import cv2
import numpy as np

from .main import STATION, ROOT, confirm, digest, read, require, station, write
from .data import KEYS, FPS, indices, toggle, save_take, show, viewer

ROLES = ("leader", "follower", "camera")
CAL = STATION / "calibration"


def devices():
    """List Linux devices without probing motors or issuing a movement."""
    from serial.tools.list_ports import comports
    for port in comports():
        print(port.device, port.description)
    for pattern in ("serial/by-id/*", "serial/by-path/*", "v4l/by-id/*", "v4l/by-path/*", "video*"):
        for item in sorted(Path("/dev").glob(pattern)):
            print(item, "->", item.resolve())
    print("Use the physical labels. Linux port numbers alone do not identify a role.")


def paths(cfg):
    for role in ROLES:
        prefix = "/dev/v4l/" if role == "camera" else "/dev/serial/"
        entry = cfg.get(role)
        require(isinstance(entry, str) and entry.startswith((prefix+"by-id/", prefix+"by-path/")),
                f"Assign a stable {role} path with identify_arms.py --setup.")
        dev = Path(entry).resolve(strict=True)
        require(dev.is_char_device() and os.access(dev, os.R_OK | os.W_OK), f"No access to {dev}")
        print(role, entry, "->", dev)
    require(not os.path.samefile(cfg["leader"], cfg["follower"]), "Two roles share one controller.")


def assign():
    """TA assigns printed roles. Numbered ports can change on reboot."""
    devices()
    path = STATION / "station.json"
    require(not path.exists(), "Station already registered. Have the TA review Station/station.json.")
    cfg = read(ROOT / "Config/station.example.json")
    cfg["station"] = input("Physical bench ID (letters, digits, - or _) > ").strip()
    import re
    require(re.fullmatch(r"[a-zA-Z0-9_-]{1,32}", cfg["station"]), "Invalid bench ID.")
    for role in ROLES:
        cfg[role] = input(f"Paste the labeled {role} device path > ").strip()
    cfg["ssh_alias"] = input("Assigned training SSH alias, or Enter to set up later > ").strip() or None
    paths(cfg)
    confirm("SAVE")
    write(path, cfg)


def arm(cfg, role):
    """The five joints use degrees. The sixth channel is gripper opening in percent."""
    from lerobot.robots.so_follower import SO101Follower, SO101FollowerConfig
    from lerobot.teleoperators.so_leader import SO101Leader, SO101LeaderConfig
    settings = dict(id=cfg["station"] + "_" + role, calibration_dir=CAL,
                    port=cfg[role], use_degrees=True)
    if role == "leader":
        return SO101Leader(SO101LeaderConfig(**settings))
    # Per-command tracking cap. This is not a workspace or collision detector.
    return SO101Follower(SO101FollowerConfig(**settings, max_relative_target=3.0))


def identity(cfg):
    """A changed calibration or camera requires separate demonstrations."""
    return [cfg[r] for r in ROLES] + [digest(CAL / (cfg["station"]+"_"+r+".json")) for r in ROLES[:2]]


@contextmanager
def camera(cfg):
    source = cv2.VideoCapture(cfg["camera"], cv2.CAP_V4L2)
    try:
        require(source.isOpened(), "Front camera unavailable.")
        source.set(cv2.CAP_PROP_FRAME_WIDTH, cfg["width"])
        source.set(cv2.CAP_PROP_FRAME_HEIGHT, cfg["height"])
        source.set(cv2.CAP_PROP_FPS, FPS)
        source.set(cv2.CAP_PROP_BUFFERSIZE, 1)
        yield source
    finally:
        source.release()


def picture(source):
    ok, image = source.read()
    require(ok and image is not None and image.shape == (480, 640, 3), "Expected a fresh 640 × 480 frame.")
    return image


@contextmanager
def keyboard():
    """Read one key without Enter. Restore the normal terminal even after Ctrl+C."""
    fd = sys.stdin.fileno()
    require(sys.stdin.isatty(), "Open a terminal in the SDK directory.")
    old = termios.tcgetattr(fd)
    try:
        tty.setcbreak(fd)
        yield lambda: os.read(fd, 1).decode("ascii", "ignore").lower() if select.select([fd], [], [], 0)[0] else ""
    finally:
        termios.tcsetattr(fd, termios.TCSADRAIN, old)


def ordered(values):
    x = np.array([values[k] for k in KEYS], dtype=np.float32)
    require(np.isfinite(x).all(), "Invalid position feedback.")
    return x


def matched(a, b):
    return np.max(np.abs(a[:5] - b[:5])) <= 5 and abs(a[5] - b[5]) <= 8


def open_arm(stack, cfg, role):
    """Check the motor-side calibration before configuring the controller."""
    a = arm(cfg, role)
    require(a.calibration, f"Missing {role} calibration. Ask the TA.")
    a.bus.connect()
    stack.callback(a.bus.disconnect)
    require(a.bus.is_calibrated, f"{role} calibration changed. Ask the TA.")
    return a


def practice(mode, cfg, folder):
    """Record each sample in time order. No filesystem writes inside the control loop."""
    recording = mode == "record"
    program = mode == "programmed_motion"
    points_file = folder / "practice_points.json"
    tag = identity(cfg)
    if program:
        plan = read(points_file)
        require(plan["identity"] == tag, "The saved teaching points belong to a different setup.")
        points = np.asarray(plan["points"], dtype="f4")
        require(points.ndim == 2 and points.shape[1] == 6 and 2 <= len(points) <= 8
                and np.isfinite(points).all(), "Teach 2–8 points with P in teleoperate.py.")
        require(np.max(np.abs(np.diff(points, axis=0))) <= 10, "Teach closer points for this small-motion exercise.")
        print("Reviewed joint targets in degrees and gripper percent:", points)
    print("TA supervision required. Clear the bench. Check stop access and match starting poses.")
    print("Q or Ctrl+C exits software. Use the bench stop for an emergency.")
    rr = viewer(mode)
    confirm("START")
    captured, marks = [], []
    deciding = paused = False
    take_id = None
    with ExitStack() as stack:
        cap = stack.enter_context(camera(cfg))
        key = stack.enter_context(keyboard())
        picture(cap)
        follower = open_arm(stack, cfg, "follower")
        leader = None if program else open_arm(stack, cfg, "leader")
        start = ordered(follower.get_observation())
        first = points[0] if program else ordered(leader.get_action())
        require(matched(start, first), "Starting poses differ. Exit and ask the TA to align.")
        if leader:
            leader.configure()
        follower.configure()
        print("Q exits. " + ("Enter starts/stops a take." if recording else
                             "Press N for each taught point." if program else "P marks a practice point."))
        goal, point = start, 0
        origin = last = time.monotonic_ns()
        preview_at = origin
        active = False
        selected_count = len(indices(folder))
        while True:
            image = picture(cap)
            now = time.monotonic_ns()
            k = key()
            if k == "q":
                if active:
                    print("Stopped before saving the current take.")
                break
            require(0 < now-last < 250_000_000, "Control cycle too late. Check the station.")
            last = now
            state = ordered(follower.get_observation())
            measured = time.monotonic_ns()
            if deciding:
                # A stopped take is held for review. The leader cannot move the follower here.
                if k in ("s", "r"):
                    if k == "s":
                        toggle(folder, take_id)
                        selected_count = len(indices(folder))
                    print("Left out." if k == "r" else "Selection stored.")
                    print("Q to exit. Match poses and press C to continue.")
                    deciding = False
                    paused = True
                continue
            if program:
                if k == "n":
                    require(point < len(points), "End of practice path.")
                    require(matched(state, goal), "Wait for the last point before advancing.")
                    goal = points[point]
                    point += 1
                    print("Point", point, "of", len(points))
                wanted = goal
            else:
                wanted = ordered(leader.get_action())
                if paused:
                    if k != "c":
                        continue
                    require(matched(state, wanted), "Re-align before resuming.")
                    paused = False
                require(np.max(np.abs(wanted[:5] - state[:5])) <= 18, "Tracking mismatch. Re-align the arms.")
            requested = time.monotonic_ns()
            require(requested - now < 150_000_000, "Stale command. End this attempt.")
            # Track the target returned by LeRobot, which may differ from the leader request.
            sent = follower.send_action(dict(zip(KEYS, wanted.tolist())))
            applied = ordered(sent)
            stamp = time.monotonic_ns()
            if k == "p" and mode == "teleoperate" and len(marks) < 8:
                marks.append(state.tolist())
                print("Saved practice point", len(marks))
            if recording and k in ("\r", "\n"):
                if not active:
                    require(selected_count < 50, "Selection full. Manage the list before recording.")
                    active = True
                    print("Recording. Press Enter to end.")
                else:
                    active = False
                    take_id = save_take(folder, captured, tag, cfg["task"])
                    captured.clear()
                    print("S selects this take. R leaves it out. Q exits.")
                    deciding = True
                    last = time.monotonic_ns()
                    continue
            if active:
                require(len(captured) < 3600, "Two-minute memory limit reached. Split the task.")
                ok, jpg = cv2.imencode(".jpg", image, [cv2.IMWRITE_JPEG_QUALITY, 94])
                require(ok, "Image encoding failed.")
                captured.append((jpg, [now, measured, requested, stamp], state, wanted, applied))
            if now >= preview_at:
                show(rr, (now-origin)/1e9, image, state, applied)
                preview_at = now + 125_000_000
            time.sleep(max(0, 1/FPS - (time.monotonic_ns()-now)/1e9))
    if len(marks) >= 2:
        write(points_file, {"identity": tag, "points": marks})
        print("Stored practice points for programmed_motion.py")
    rr.disconnect()


def calibrate(config, role):
    """Write only the explicitly chosen controller, using LeRobot's own instructions."""
    paths(config)
    print("TA only. Support the arm. Follow the SO-101 calibration guide.")
    confirm("CALIBRATE " + role)
    CAL.mkdir(parents=True, exist_ok=True)
    a = arm(config, role)
    a.bus.connect()
    try:
        a.calibrate()
    finally:
        a.bus.disconnect()
