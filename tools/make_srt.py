"""Write an .srt subtitle file from a reel's timeline.ts `lines` table.

Usage: python3 tools/make_srt.py working/intro/timeline.ts OUT.srt
"""
import re
import sys

LINE = re.compile(r'\{\s*from:\s*([\d.]+),\s*to:\s*([\d.]+),\s*who:\s*"(\w+)",\s*text:\s*"((?:[^"\\]|\\.)*)"\s*\}')


def ts(sec: float) -> str:
    ms = round(sec * 1000)
    h, ms = divmod(ms, 3600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


def main(src: str, out: str) -> None:
    rows = LINE.findall(open(src, encoding="utf-8").read())
    with open(out, "w", encoding="utf-8") as fh:
        for i, (a, b, who, text) in enumerate(rows, 1):
            fh.write(f"{i}\n{ts(float(a))} --> {ts(float(b))}\n{who.title()}: {text}\n\n")
    print(out, len(rows), "lines")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
