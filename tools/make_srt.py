"""Write an .srt subtitle file from a reel's timeline.ts `lines` table.

Usage: python3 tools/make_srt.py working/intro/timeline.ts OUT.srt [--lang en|te]

--lang en uses each line's `en` field (the English subtitle) where a line has one;
the default (te) uses `text`, what is actually said.
"""
import re
import sys

LINE = re.compile(r'\{\s*from:\s*([\d.]+),\s*to:\s*([\d.]+),\s*who:\s*"(\w+)",\s*text:\s*"((?:[^"\\]|\\.)*)"(?:,\s*en:\s*"((?:[^"\\]|\\.)*)")?\s*\}')


def ts(sec: float) -> str:
    ms = round(sec * 1000)
    h, ms = divmod(ms, 3600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def main(src: str, out: str, lang: str = "te") -> None:
    rows = LINE.findall(open(src, encoding="utf-8").read())
    with open(out, "w", encoding="utf-8") as fh:
        for i, (a, b, who, text, en) in enumerate(rows, 1):
            if lang == "en" and en:
                text = en
            fh.write(f"{i}\n{ts(float(a))} --> {ts(float(b))}\n{who.title()}: {text}\n\n")
    print(out, len(rows), "lines")


if __name__ == "__main__":
    args = sys.argv[1:]
    lang = "te"
    if "--lang" in args:
        k = args.index("--lang")
        lang = args[k + 1]
        del args[k : k + 2]
    main(args[0], args[1], lang)
