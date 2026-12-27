"""
Moments des mots (sous-titres synchronisés) des voix fabriquées sur Colab : même calcul que
scripts/explainerTimings.py (faster-whisper « medium », français), sur la carte graphique si elle répond.
Pour chaque sortie/.../<clé>-<empreinte>.m4a sans .json, écrit le .json à côté : {"d": durée, "w": [[début, fin, "mot"], ...]}.
S'il échoue, ce n'est pas grave : sur l'ordinateur, generateExplainerAudio.ts / explainerTimings.py les complète.
"""
import json
import os
import subprocess
import sys

import av
import numpy as np
from faster_whisper import WhisperModel

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "sortie")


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


def probe():
    """Essai à part : si les bibliothèques CUDA manquent, ctranslate2 fait planter tout le processus (pas une
    exception qu'on peut rattraper), donc on l'essaie dans un processus séparé."""
    model = WhisperModel("medium", device="cuda", compute_type="float16")
    model.transcribe(np.zeros(16000, dtype=np.float32), language="fr")


def main():
    todo = []
    for root, _, names in os.walk(OUT):
        for name in sorted(names):
            if name.endswith(".m4a"):
                out = os.path.join(root, name[:-4] + ".json")
                if not os.path.exists(out):
                    todo.append((os.path.join(root, name), out))
    print(f"moments des mots : {len(todo)} fichier(s)", flush=True)
    if not todo:
        return
    test = subprocess.run([sys.executable, "-W", "ignore", os.path.abspath(__file__), "--essai"], capture_output=True, text=True)
    if test.returncode != 0:
        # Sur le processeur de Colab ce serait très long : on laisse l'ordinateur de Claude les calculer.
        print("carte graphique indisponible pour la reconnaissance : on passe (Claude les calculera sur l'ordinateur)", flush=True)
        print(test.stderr[-1500:], flush=True)
        return
    model = WhisperModel("medium", device="cuda", compute_type="float16")
    print("reconnaissance sur la carte graphique", flush=True)
    for src, out in todo:
        audio = load(src)
        segs, _ = model.transcribe(audio, language="fr", beam_size=5, word_timestamps=True, vad_filter=False)
        words = []
        for s in segs:
            for w in s.words or []:
                t = w.word.strip()
                if t:
                    words.append([round(w.start, 3), round(w.end, 3), t])
        with open(out, "w", encoding="utf-8") as f:
            json.dump({"d": round(len(audio) / 16000, 3), "w": words}, f, ensure_ascii=False, separators=(",", ":"))
        print(f"[moments] {os.path.basename(out)} : {len(words)} mots", flush=True)


if __name__ == "__main__":
    if "--essai" in sys.argv:
        probe()
    else:
        main()
