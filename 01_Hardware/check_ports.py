"""Find the two USB serial controllers. This script never opens a port.

Trace the cables to the physical boards. A controller number such as ttyACM0
can change at the next boot. Ask the tutor before changing connections.
"""
import os
from pathlib import Path
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import workshop  # Select the packaged Python before importing PySerial.
from serial.tools import list_ports


def main():
    # A stable symlink tells us which port the same USB path refers to today.
    names = list(Path("/dev/serial").glob("by-*/*"))
    ports = sorted(list_ports.comports(), key=lambda p: p.device)
    for port in ports:
        print(port.device, port.description)
        print("  read/write access:", os.access(port.device, os.R_OK | os.W_OK))
        for name in names:
            if name.resolve() == Path(port.device).resolve():
                print(" ", name)
    if not ports:
        raise SystemExit("No serial ports found. Check the board, data cable and workstation with your tutor.")
    print("Match both labels before assigning roles. A listed port does not confirm a motor response.")


if __name__ == "__main__":
    import argparse
    argparse.ArgumentParser(description=__doc__).parse_args()
    main()
