"""Transcribe Sam's take with word timings. Usage: python transcribe.py IN OUT.json [lang]"""
import sys, json
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", download_root=r"E:\cache\whisper")
lang = sys.argv[3] if len(sys.argv) > 3 else None
segs, info = m.transcribe(sys.argv[1], language=lang, vad_filter=True, condition_on_previous_text=False, word_timestamps=True)
rows = [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text,
         "words": [[round(w.start, 2), round(w.end, 2), w.word] for w in (s.words or [])]} for s in segs]
json.dump({"lang": info.language, "segments": rows}, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for r in rows: print(r["start"], r["end"], r["text"])
