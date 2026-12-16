from faster_whisper import WhisperModel
m = WhisperModel("large-v3", device="cpu", compute_type="int8", download_root=r"E:\cache\whisper")
for f, off in (("a.wav", 1.5), ("k.wav", 33.6), ("e.wav", 11.0)):
    for lang in ("te", "en"):
        segs, _ = m.transcribe(f, language=lang, vad_filter=False, beam_size=5, condition_on_previous_text=False, word_timestamps=True)
        print("==", f, lang, " | ".join(f"{s.text} [" + " ".join(f"{w.word.strip()}@{round(w.start+off,2)}" for w in (s.words or [])) + "]" for s in segs))
