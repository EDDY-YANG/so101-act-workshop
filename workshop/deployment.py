"""Single supervised trial. This software is not a safety-rated controller."""
import time
import numpy as np
import torch

from .main import confirm, require
from .data import indices, take, load, KEYS, FPS, viewer, show
from .drive import require_original
from .hardware import arm, paths, identity, ordered, matched, camera, keyboard, picture
from .inference import inputs
from Server.policy import predict


def supervised_trial(folder, config, model, stats, no_send):
    """Standby reads bus feedback directly, avoiding LeRobot's torque configuration."""
    paths(config)
    tag = identity(config)
    reference = load(take(folder, indices(folder)[0]))
    require(np.array_equal(reference["identity"], tag), "Station or calibration mismatch.")
    require(str(reference["task"]) == config["task"], "The recorded task changed.")
    robot = arm(config, "follower")
    require(robot.calibration, "Missing follower calibration.")
    print("Support the arm. Clear the bench. Tutor must verify the stop and starting pose.")
    confirm("CHECK")
    rr = viewer("live_check")
    torch.set_num_threads(min(4, torch.get_num_threads()))
    configured = False
    robot.bus.connect()  # Handshake and feedback only. No robot.connect() in standby.
    try:
        require(robot.bus.is_calibrated, "Motor-side calibration does not match this station.")
        with camera(config) as cap:
            for _ in range(3):
                image = picture(cap)
                t0 = time.monotonic()
                pose = ordered(robot.get_observation())
                chunk = predict(model, stats, inputs(image, pose))[0].numpy()
                delay = time.monotonic() - t0
                show(rr, t0, image, pose, chunk[0], all_joints=True)
            print("Measured pose:", pose, "\nFirst prediction:", chunk[0])
            print(f"Observation to prediction: {delay*1000:.1f} ms. No action sent.")
            if no_send:
                return
            require(delay < 0.15 and matched(pose, chunk[0]),
                    "Slow or mismatched first prediction. Do not start.")
            print("Check the live view, predicted direction and clear workspace with the tutor.")
            print("One trial, up to 25 s. Q ends software control. Use the physical stop for emergencies.")
            confirm("DEPLOY")
            require_original()
            require(robot.bus.is_calibrated, "Calibration changed.")
            # Discard old camera buffers and recompute after the human pause.
            for _ in range(3):
                picture(cap)
            require(matched(pose, ordered(robot.get_observation())), "Start pose changed.")
            configured = True
            robot.configure()
            one_trial(robot, cap, rr, model, stats)
    finally:
        try:
            robot.bus.disconnect(disable_torque=configured)
        finally:
            rr.disconnect()


def one_trial(robot, cap, rr, model, stats):
    """Re-observe after a short prefix. End on stale input or a tracking jump."""
    start = tick = time.monotonic()
    remaining = []
    sent_count = 0
    with keyboard() as key:
        while time.monotonic() - start < 25:
            if key() == "q":
                break
            image = picture(cap)
            now = time.monotonic()
            require(now - tick < .25, "Control stream interrupted.")
            tick = now
            pose = ordered(robot.get_observation())
            if not remaining:
                # ACT predicts 30 targets. Execute a prefix before looking again.
                future = predict(model, stats, inputs(image, pose))[0].numpy()
                remaining = list(future[:10])
            target = remaining.pop(0)
            if sent_count == 0:
                require(matched(pose, target), "First command is too far from the measured pose.")
            require(np.max(np.abs(pose[:5] - target[:5])) <= 12, "Joint tracking mismatch.")
            require(time.monotonic()-now < .15, "Stale action. Stop the trial.")
            if key() == "q" or time.monotonic()-start >= 25:
                break
            actual = robot.send_action(dict(zip(KEYS, target.tolist())))
            sent_count += 1
            if sent_count % 5 == 0:
                show(rr, now, image, pose, ordered(actual))
            time.sleep(max(0, 1/FPS - (time.monotonic()-now)))
    print("Targets issued:", sent_count, "• Score the physical outcome separately.")
