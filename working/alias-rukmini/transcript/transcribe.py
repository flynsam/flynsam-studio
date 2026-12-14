import os, glob
for d in glob.glob("E:/flynsam/.venv/Lib/site-packages/nvidia/*/bin"):
    os.add_dll_directory(d); os.environ["PATH"] = d + os.pathsep + os.environ["PATH"]
import sys, json, time
from faster_whisper import WhisperModel
src, out, model_name, lang, device = sys.argv[1:6]
ct = "int8_float16" if device == "cuda" else "int8"
m = WhisperModel(model_name, device=device, compute_type=ct, download_root=r"E:\cache\whisper")
t = time.time()
segs, info = m.transcribe(src, language=None if lang == "auto" else lang, word_timestamps=True, vad_filter=False, beam_size=5)
res = {"language": info.language, "prob": info.language_probability, "segments": []}
for s in segs:
    res["segments"].append({"start": s.start, "end": s.end, "text": s.text,
        "words": [{"w": w.word, "s": round(w.start, 3), "e": round(w.end, 3), "p": round(w.probability, 3)} for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text}", flush=True)
json.dump(res, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("done", time.time() - t, info.language, info.language_probability)
