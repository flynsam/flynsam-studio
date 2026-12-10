import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", download_root=r"E:\cache\whisper")
src = sys.argv[1]
out = []
for lang in ("te", None):
    segs, info = m.transcribe(src, language=lang, vad_filter=True, condition_on_previous_text=False, word_timestamps=True)
    rows = []
    for s in segs:
        rows.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text,
                     "words": [[round(w.start, 2), round(w.end, 2), w.word] for w in (s.words or [])]})
    out.append({"lang": lang or info.language, "segments": rows})
json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("done")
