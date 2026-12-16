import sys
from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", download_root=r"E:\cache\whisper")
for f, off in (("mid.wav", 12.0), ("end.wav", 38.4)):
    for lang in ("te", "en"):
        segs, _ = m.transcribe(f, language=lang, vad_filter=False, condition_on_previous_text=False, word_timestamps=True)
        print("==", f, lang)
        for s in segs:
            print(round(s.start+off,2), round(s.end+off,2), s.text)
            print("   ", " ".join(f"{w.word.strip()}@{round(w.start+off,2)}" for w in (s.words or [])))
