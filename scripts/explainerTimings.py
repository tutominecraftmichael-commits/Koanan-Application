"""
Moments des mots dans la voix des explications animées (fondateur, 2026-12-23 : « les sous-titres sont parfois en
retard »). Pour chaque fichier <clé>-<empreinte>.m4a d'un dossier, écrit à côté <clé>-<empreinte>.json :
  {"d": durée en s, "w": [[début, fin, "mot"], ...]}
Le lecteur s'en sert pour faire apparaître chaque mot du sous-titre au moment où la voix le dit.

Reconnaissance vocale LOCALE (faster-whisper, modèle « medium », sur l'ordinateur) : gratuit, rien n'est envoyé.
Besoin de Python avec les paquets faster-whisper et av (EXPLAINER_PYTHON dans generateExplainerAudio.ts).

  python -I scripts/explainerTimings.py <dossier> [--force]
"""
import json
import os
import sys

import av
import numpy as np
from faster_whisper import WhisperModel


def load(path):
    chunks = []
    with av.open(path) as c:
        rs = av.AudioResampler(format="s16", layout="mono", rate=16000)
        for frame in c.decode(audio=0):
            for f in rs.resample(frame):
                chunks.append(f.to_ndarray().reshape(-1))
        for f in rs.resample(None):
            chunks.append(f.to_ndarray().reshape(-1))
    return np.concatenate(chunks).astype(np.float32) / 32768.0


def main():
    folder = sys.argv[1]
    force = "--force" in sys.argv
    todo = []
    for name in sorted(os.listdir(folder)):
        if not name.endswith(".m4a"):
            continue
        out = os.path.join(folder, name[:-4] + ".json")
        if force or not os.path.exists(out):
            todo.append((os.path.join(folder, name), out))
    if not todo:
        print("moments des mots : rien à faire")
        return
    model = WhisperModel("medium", device="cpu", compute_type="int8")
    for src, out in todo:
        audio = load(src)
        segs, _ = model.transcribe(audio, language="fr", beam_size=5, word_timestamps=True, vad_filter=False)
        words = []
        for s in segs:
            for w in s.words or []:
                t = w.word.strip()
                if t:
                    words.append([round(w.start, 3), round(w.end, 3), t])
        data = {"d": round(len(audio) / 16000, 3), "w": words}
        with open(out, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
        print(f"[moments] {os.path.basename(out)} : {len(words)} mots")


if __name__ == "__main__":
    main()
