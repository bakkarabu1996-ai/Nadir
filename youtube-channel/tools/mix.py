"""Final audio mix for a Hushwork episode (playbook section 5).

Remotion renders the picture muted; this builds the soundtrack offline from the
same timeline (studio/src/episode.json) and muxes it in:

  voice  Kokoro clips (24 kHz) placed at their scene starts, resampled to 48 kHz
         with soxr, then HPF 80 Hz, -2.5 dB @ 300 Hz, +2 dB @ 4 kHz, 2.5:1
         compression, light de-ess, normalised to -16 LUFS.
  music  bed at -26 LUFS, ducked a further 10 dB wherever the voice is speaking
         (gain envelope from the real voice activity: 150 ms look-ahead, 250 ms
         fade down, 800 ms fade up, gaps shorter than 0.7 s stay ducked so the
         bed never swells between phrases). Net: music ~20 dB under the voice.
  sfx    cues listed in episode.json ("sfx": [{file, frame, volume}]).
  master sum -> two-pass loudnorm to -14 LUFS integrated, true peak -1.5 dBTP (QA limit -1),
         48 kHz. The result is measured and reported.

Usage (normally called by make_episode.py):
  python mix.py studio/src/episode.json studio/public video_muted.mp4 out.mp4
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000

VOICE_LUFS = -16.0
MUSIC_BED_LUFS = -26.0  # with no voice (intro, gaps, outro)
DUCK_DB = -10.0  # extra reduction under speech -> bed ~ -36 LUFS, ~20 dB under voice
MASTER_LUFS = -14.0
MASTER_TP = -1.5  # aim below the -1 dBTP limit: AAC encoding adds ~0.5 dB of overs
MASTER_LRA = 9.0

VOICE_CHAIN = (
    "highpass=f=80,"
    "equalizer=f=300:t=q:w=1.0:g=-2.5,"
    "equalizer=f=4000:t=q:w=1.2:g=2,"
    "acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120:knee=6,"
    "deesser=i=0.3"
)


def ffmpeg(*args):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostdin", "-y", *args], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"ffmpeg failed: {' '.join(args)}\n{r.stderr[-2000:]}")
    return r.stderr


def measure(path, extra_filter=""):
    """EBU R128 stats of a file via loudnorm's analysis pass."""
    flt = (extra_filter + "," if extra_filter else "") + \
        f"loudnorm=I={MASTER_LUFS}:TP={MASTER_TP}:LRA={MASTER_LRA}:print_format=json"
    err = ffmpeg("-i", str(path), "-af", flt, "-f", "null", "-")
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", err, re.S)
    if not m:
        raise RuntimeError("could not read loudnorm stats:\n" + err[-1500:])
    return json.loads(m.group(0))


def loudnorm_2pass(src, dst, target, tp=MASTER_TP, lra=MASTER_LRA, pre=""):
    """Two-pass EBU R128 normalisation (linear when possible) to 48 kHz 24-bit."""
    s = measure_at(src, target, tp, lra, pre)
    flt = (pre + "," if pre else "") + (
        f"loudnorm=I={target}:TP={tp}:LRA={lra}:measured_I={s['input_i']}:measured_TP={s['input_tp']}:"
        f"measured_LRA={s['input_lra']}:measured_thresh={s['input_thresh']}:offset={s['target_offset']}:"
        f"linear=true:print_format=summary,aresample={SR}:resampler=soxr"
    )
    ffmpeg("-i", str(src), "-af", flt, "-ar", str(SR), "-c:a", "pcm_s24le", str(dst))


def measure_at(src, target, tp, lra, pre=""):
    flt = (pre + "," if pre else "") + f"loudnorm=I={target}:TP={tp}:LRA={lra}:print_format=json"
    err = ffmpeg("-i", str(src), "-af", flt, "-f", "null", "-")
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", err, re.S)
    return json.loads(m.group(0))


def lufs(x, tmp):
    """Integrated loudness of a float array (stereo or mono) at SR."""
    p = Path(tmp) / "_m.wav"
    sf.write(str(p), x, SR, subtype="FLOAT")
    return float(measure(p)["input_i"])


def read_48k(path, tmp):
    """Read any wav as float stereo at 48 kHz (soxr resample when needed)."""
    data, sr = sf.read(str(path), dtype="float32", always_2d=True)
    if sr != SR:
        out = Path(tmp) / ("_rs_" + Path(path).name)
        ffmpeg("-i", str(path), "-af", f"aresample={SR}:resampler=soxr", "-c:a", "pcm_f32le", str(out))
        data, sr = sf.read(str(out), dtype="float32", always_2d=True)
    if data.shape[1] == 1:
        data = np.repeat(data, 2, axis=1)
    return data[:, :2]


def place(stem, clip, start):
    s = max(0, int(round(start)))
    if s >= len(stem):
        return
    clip = clip[: len(stem) - s]
    stem[s:s + len(clip)] += clip


def duck_envelope(voice, hop=480, thresh_db=-45.0, min_gap=0.7, lookahead=0.15, down=0.25, up=0.8):
    """Gain curve (linear, per sample) for the music: 1.0 in silence, DUCK_DB under speech."""
    mono = np.abs(voice).max(axis=1)
    n = len(mono) // hop + 1
    pad = np.zeros(n * hop)
    pad[: len(mono)] = mono
    rms = np.sqrt(np.mean(pad.reshape(n, hop) ** 2, axis=1) + 1e-12)
    active = 20 * np.log10(rms) > thresh_db
    fps = SR / hop
    # close gaps shorter than min_gap so the bed doesn't swell between phrases
    idx = np.flatnonzero(active)
    if len(idx):
        gaps = np.diff(idx)
        for a, g in zip(idx[:-1], gaps):
            if 1 < g <= min_gap * fps:
                active[a:a + g] = True
    # look-ahead: start ducking slightly before the first word
    la = int(lookahead * fps)
    if la:
        active = active | np.concatenate([active[la:], np.zeros(la, bool)])
    target = np.where(active, DUCK_DB, 0.0)
    # asymmetric smoothing: fast down, slow up
    a_down = 1 - np.exp(-1 / (down * fps / 3))
    a_up = 1 - np.exp(-1 / (up * fps / 3))
    g = np.zeros(n)
    cur = 0.0
    for i, t in enumerate(target):
        cur += (a_down if t < cur else a_up) * (t - cur)
        g[i] = cur
    gain = 10 ** (g / 20)
    return np.interp(np.arange(len(voice)), np.arange(n) * hop, gain).astype(np.float32)


def build(episode_path, public_dir, video_in, video_out):
    ep = json.load(open(episode_path, encoding="utf-8"))
    pub = Path(public_dir)
    fps = ep["fps"]
    total_frames = sum(s["frames"] for s in ep["scenes"])
    n = int(round(total_frames / fps * SR))
    with tempfile.TemporaryDirectory() as tmp:
        tmpd = Path(tmp)
        # --- voice stem
        voice = np.zeros((n, 2), np.float32)
        frame = 0
        for sc in ep["scenes"]:
            if sc.get("audio"):
                place(voice, read_48k(pub / sc["audio"], tmp), frame / fps * SR)
            frame += sc["frames"]
        raw = tmpd / "voice_raw.wav"
        sf.write(str(raw), voice, SR, subtype="FLOAT")
        vproc = tmpd / "voice.wav"
        loudnorm_2pass(raw, vproc, VOICE_LUFS, tp=-2.0, lra=11, pre=VOICE_CHAIN)
        voice = read_48k(vproc, tmp)[:n]
        voice = np.pad(voice, ((0, n - len(voice)), (0, 0)))

        # --- music stem
        music = np.zeros((n, 2), np.float32)
        if ep.get("music"):
            m = read_48k(pub / ep["music"], tmp)[:n]
            music[: len(m)] = m
            music *= 10 ** ((MUSIC_BED_LUFS - lufs(music, tmp)) / 20)
            music *= duck_envelope(voice)[:, None]

        # --- sfx stem
        sfx = np.zeros((n, 2), np.float32)
        for cue in ep.get("sfx", []):
            clip = read_48k(pub / cue["file"], tmp) * float(cue.get("volume", 1.0))
            place(sfx, clip, cue["frame"] / fps * SR)

        mix = voice + music + sfx
        premaster = tmpd / "premaster.wav"
        sf.write(str(premaster), mix, SR, subtype="FLOAT")
        master = tmpd / "master.wav"
        loudnorm_2pass(premaster, master, MASTER_LUFS)

        ffmpeg("-i", str(video_in), "-i", str(master), "-map", "0:v:0", "-map", "1:a:0",
               "-c:v", "copy", "-c:a", "aac", "-b:a", "384k", "-ar", str(SR), "-ac", "2",
               "-shortest", "-movflags", "+faststart", str(video_out))
    stats = measure(video_out)  # measure what YouTube will receive (after AAC encoding)
    report = {
        "integrated_lufs": float(stats["input_i"]),
        "true_peak_dbtp": float(stats["input_tp"]),
        "lra": float(stats["input_lra"]),
        "sample_rate": SR,
        "ok": -15.0 <= float(stats["input_i"]) <= -13.5 and float(stats["input_tp"]) <= -1.0,
    }
    print("AUDIO", json.dumps(report), flush=True)
    return report


if __name__ == "__main__":
    build(*sys.argv[1:5])
