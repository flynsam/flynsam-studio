import sys
from faster_whisper import WhisperModel
import numpy as np, wave
m = WhisperModel("large-v3", device="cpu", compute_type="int8", download_root=r"E:\cache\whisper")
f = wave.open("raw16.wav"); sr = 16000; x = np.frombuffer(f.readframes(f.getnframes()), dtype=np.int16).astype(np.float32) / 32768
for a in [0, 6, 12, 18, 24, 30, 36, 42]:
    seg = x[int(a*sr):int((a+9)*sr)]
    for lang in ("te", "en"):
        s, _ = m.transcribe(seg, language=lang, vad_filter=False, condition_on_previous_text=False, word_timestamps=True)
        words = [(round(a+wd.start,2), wd.word) for sg in s for wd in (sg.words or [])]
        print(a, lang, " ".join(f"{t}:{t2}" for t,t2 in words), flush=True)
