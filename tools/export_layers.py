"""Export a finished reel as editing layers: clean video + exactly four layers.

Usage:
  .venv\\Scripts\\python.exe tools/export_layers.py REEL_FOLDER COMPOSITION VERSION

Example:
  .venv\\Scripts\\python.exe tools/export_layers.py water-breathing WaterBreathing v11

Writes working/<REEL_FOLDER>/renders/layers-<VERSION>/:

  01-video-clean.mp4   picture only: no subtitles, no audio
  02-voice.wav         layer 1: all voice lines on one track
  03-bgm.wav           layer 2: background music
  04-sfx.wav           layer 3: every sound effect on one track
  05-subtitles.mov     layer 4: transparent ProRes 4444 subtitles
  05-subtitles.srt          (same subtitles as text, for the editor's caption tool)
  README.txt

Every file is full reel length and starts at 0:00, so they line up when stacked.

The reel needs:
  - a composition COMPOSITION whose props include showCaptions and stem
    ("mix" | "voice" | "sfx" | "music" | "none"), see src/lib/layers.ts;
  - a composition COMPOSITION + "Captions" that draws only the subtitles;
  - working/<REEL_FOLDER>/timeline.ts with the `lines` table (for the .srt).
"""
import json
import os
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CLI = ROOT / "node_modules" / "@remotion" / "cli" / "remotion-cli.js"
sys.path.insert(0, str(ROOT / "tools"))
import make_srt  # noqa: E402

PRORES = ["--codec=prores", "--prores-profile=4444", "--pixel-format=yuva444p10le", "--image-format=png"]

# (file, stem, extra remotion args)
AUDIO_LAYERS = [
    ("02-voice.wav", "voice"),
    ("03-bgm.wav", "music"),
    ("04-sfx.wav", "sfx"),
]

README = """{title}: editing layers ({version})

Drop every file on its own track at 0:00. All are full length and line up.

  01-video-clean.mp4   the picture, no subtitles, no sound
  02-voice.wav         voice (all lines)
  03-bgm.wav           background music
  04-sfx.wav           sound effects
  05-subtitles.mov     subtitles on a transparent background (ProRes 4444)
  05-subtitles.srt     the same subtitles as text
"""


def render(args: list[str]) -> None:
    cmd = ["node", str(CLI), "render", *args]
    print(">", " ".join(cmd[2:]), flush=True)
    subprocess.run(cmd, cwd=ROOT, check=True)


def main(folder: str, comp: str, version: str) -> None:
    reel = ROOT / "working" / folder
    timeline = reel / "timeline.ts"
    if not timeline.exists():
        sys.exit(f"no {timeline}")
    out = reel / "renders" / f"layers-{version}"
    out.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory() as tmp:
        def props(stem: str) -> str:
            p = Path(tmp) / f"{stem}.json"
            p.write_text(json.dumps({"showCaptions": False, "stem": stem}), encoding="utf-8")
            return f"--props={p}"

        render([comp, str(out / "01-video-clean.mp4"), props("none"), "--muted"])
        for name, stem in AUDIO_LAYERS:
            render([comp, str(out / name), props(stem), "--codec=wav"])
        render([f"{comp}Captions", str(out / "05-subtitles.mov"), *PRORES])

    make_srt.main(str(timeline), str(out / "05-subtitles.srt"))
    (out / "README.txt").write_text(
        README.format(title=comp, version=version), encoding="utf-8", newline="\r\n" if os.name == "nt" else "\n"
    )
    print("done:", out)


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    main(*sys.argv[1:])
