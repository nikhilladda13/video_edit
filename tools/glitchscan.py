"""Find one-frame render glitches: frames that differ a lot from both neighbours while the neighbours match each other.
Usage: python3 tools/glitchscan.py out/<id>.mp4"""
import subprocess, sys
import numpy as np
W, H = 108, 192
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.int16)
d = lambda a, b: float(np.mean(np.abs(fr[a] - fr[b]) > 30))
bad = [i for i in range(1, len(fr) - 1) if d(i, i - 1) > 0.08 and d(i, i + 1) > 0.08 and d(i - 1, i + 1) < 0.04]
print(f"{len(fr)} frames, glitches at: {bad}")
