#!/usr/bin/env python3
import argparse
import json
import math
import os
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

WORKSPACE_ROOT = Path(__file__).resolve().parent.parent
BUNDLED_FFMPEG = (
    WORKSPACE_ROOT
    / "remotion"
    / "node_modules"
    / "@remotion"
    / "compositor-linux-x64-gnu"
    / "ffmpeg"
)

SAMPLE_RATE = 22050


def decode_to_wav(audio_path: Path, wav_path: Path) -> None:
    if not BUNDLED_FFMPEG.exists():
        raise FileNotFoundError(f"Bundled ffmpeg not found: {BUNDLED_FFMPEG}")
    cmd = [
        str(BUNDLED_FFMPEG),
        "-y",
        "-i",
        str(audio_path),
        "-vn",
        "-ac",
        "1",
        "-ar",
        str(SAMPLE_RATE),
        str(wav_path),
    ]
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)


def read_rms_windows(wav_path: Path, window_ms: int) -> tuple[float, list[float]]:
    with wave.open(str(wav_path), "rb") as wf:
        channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        nframes = wf.getnframes()
        raw = wf.readframes(nframes)

    if sampwidth != 2:
        raise ValueError(f"Unsupported sample width {sampwidth} (expected 16-bit PCM)")

    total_samples = len(raw) // 2
    samples = struct.unpack(f"<{total_samples}h", raw)
    if channels > 1:
        samples = samples[::channels]

    win_size = max(1, int(framerate * (window_ms / 1000.0)))
    rms_values: list[float] = []
    for i in range(0, len(samples), win_size):
        chunk = samples[i : i + win_size]
        if not chunk:
            break
        sq_sum = sum(s * s for s in chunk)
        rms = math.sqrt(sq_sum / len(chunk)) / 32768.0
        rms_values.append(rms)

    duration_sec = len(samples) / float(framerate)
    return duration_sec, rms_values


def analyze_energy(
    duration_sec: float,
    rms_values: list[float],
    fps: float,
    window_ms: int,
) -> dict:
    step_sec = window_ms / 1000.0
    max_rms = max(rms_values) if rms_values else 0.0
    if max_rms <= 1e-6:
        return {
            "durationSeconds": round(duration_sec, 4),
            "fps": fps,
            "windowMs": window_ms,
            "beats": [],
            "strongHits": [],
            "silences": [{"startSec": 0.0, "endSec": round(duration_sec, 3), "startFrame": 0, "endFrame": round(duration_sec * fps)}],
        }

    norm = [v / max_rms for v in rms_values]
    local_radius = max(3, int(0.45 / step_sec))
    min_beat_gap = max(2, int(0.32 / step_sec))

    beats = []
    last_beat_idx = -min_beat_gap

    for idx in range(1, len(norm) - 1):
        val = norm[idx]
        if val < 0.22:
            continue
        if not (val >= norm[idx - 1] and val > norm[idx + 1]):
            continue

        lo = max(0, idx - local_radius)
        hi = min(len(norm), idx + local_radius + 1)
        local_avg = sum(norm[lo:hi]) / (hi - lo)

        if val > local_avg * 1.18 and (idx - last_beat_idx) >= min_beat_gap:
            t_sec = round(idx * step_sec, 3)
            beats.append(
                {
                    "timeSec": t_sec,
                    "frame": round(t_sec * fps),
                    "energy": round(val, 3),
                }
            )
            last_beat_idx = idx

    strong_hits = [b for b in beats if b["energy"] >= 0.65]

    silence_thresh = 0.08
    min_silence_windows = max(2, int(0.20 / step_sec))
    silences = []
    run_start = None

    for idx, val in enumerate(norm):
        if val < silence_thresh:
            if run_start is None:
                run_start = idx
        else:
            if run_start is not None and (idx - run_start) >= min_silence_windows:
                s_sec = round(run_start * step_sec, 3)
                e_sec = round(idx * step_sec, 3)
                silences.append(
                    {
                        "startSec": s_sec,
                        "endSec": e_sec,
                        "startFrame": round(s_sec * fps),
                        "endFrame": round(e_sec * fps),
                    }
                )
            run_start = None

    if run_start is not None and (len(norm) - run_start) >= min_silence_windows:
        s_sec = round(run_start * step_sec, 3)
        e_sec = round(duration_sec, 3)
        silences.append(
            {
                "startSec": s_sec,
                "endSec": e_sec,
                "startFrame": round(s_sec * fps),
                "endFrame": round(e_sec * fps),
            }
        )

    return {
        "durationSeconds": round(duration_sec, 4),
        "fps": fps,
        "windowMs": window_ms,
        "beats": beats,
        "strongHits": strong_hits,
        "silences": silences,
    }


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Analyze audio energy to extract beats, strongHits, and silences in seconds and frames."
    )
    parser.add_argument("audio", help="Path to audio file (.mp3, .wav, .m4a, etc.)")
    parser.add_argument("--fps", type=float, default=30.0, help="Target video FPS (default: 30)")
    parser.add_argument("--window-ms", type=int, default=40, help="RMS analysis window in ms (default: 40)")
    parser.add_argument("--out", help="Optional output JSON path (prints to stdout if omitted)")
    args = parser.parse_args()

    audio_path = Path(args.audio).resolve()
    if not audio_path.exists():
        raise FileNotFoundError(f"Audio file not found: {audio_path}")

    with tempfile.TemporaryDirectory() as tmp_dir:
        wav_path = Path(tmp_dir) / "decoded.wav"
        decode_to_wav(audio_path, wav_path)
        duration_sec, rms_values = read_rms_windows(wav_path, args.window_ms)

    report = analyze_energy(duration_sec, rms_values, args.fps, args.window_ms)
    report["source"] = str(audio_path)

    payload = json.dumps(report, indent=2, ensure_ascii=False)
    if args.out:
        out_path = Path(args.out).resolve()
        os.makedirs(out_path.parent, exist_ok=True)
        out_path.write_text(f"{payload}\n", encoding="utf-8")
        print(f"Saved beat analysis to: {out_path}")
    else:
        print(payload)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
