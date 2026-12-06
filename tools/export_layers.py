"""Export a finished reel as editing layers: clean video + exactly four layers.

Usage:
  .venv\\Scripts\\python.exe tools/export_layers.py REEL_FOLDER COMPOSITION VERSION [--subs en,te]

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

--subs picks subtitle languages for reels whose captions take a `lang` prop
(en = English translation, te = Tenglish, what is said). The first is the
subtitle layer (05-subtitles.*); each other one is an optional extra,
05-subtitles-<lang>.mov/.srt. Without --subs the captions render as they are.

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


LANGS = {"en": "English", "te": "Tenglish (Telugu in Roman script)"}


def render(args: list[str]) -> None:
    cmd = ["node", str(CLI), "render", *args]
    print(">", " ".join(cmd[2:]), flush=True)
    subprocess.run(cmd, cwd=ROOT, check=True)


def main(folder: str, comp: str, version: str, subs: list[str] | None = None) -> None:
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
        for k, lang in enumerate(subs or [None]):
            name = "05-subtitles" if k == 0 else f"05-subtitles-{lang}"
            extra = []
            if lang:
                lp = Path(tmp) / f"sub-{lang}.json"
                lp.write_text(json.dumps({"lang": lang}), encoding="utf-8")
                extra = [f"--props={lp}"]
            render([f"{comp}Captions", str(out / f"{name}.mov"), *PRORES, *extra])
            make_srt.main(str(timeline), str(out / f"{name}.srt"), lang or "te")

    readme = README.format(title=comp, version=version)
    for lang in (subs or [])[1:]:
        readme += f"  05-subtitles-{lang}.mov/.srt   optional extra subtitles ({LANGS.get(lang, lang)})\n"
    if subs:
        readme += f"\n05-subtitles is in {LANGS.get(subs[0], subs[0])}.\n"
    (out / "README.txt").write_text(
        readme, encoding="utf-8", newline="\r\n" if os.name == "nt" else "\n"
    )
    print("done:", out)


if __name__ == "__main__":
    argv = sys.argv[1:]
    subs = None
    if "--subs" in argv:
        k = argv.index("--subs")
        subs = argv[k + 1].split(",")
        del argv[k : k + 2]
    if len(argv) != 3:
        sys.exit(__doc__)
    main(*argv, subs=subs)
