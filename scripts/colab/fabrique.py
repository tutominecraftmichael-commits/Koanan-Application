"""
Voix des explications animées, fabriquées sur Google Colab (carte graphique gratuite) au lieu de l'ordinateur :
même voix (Chatterbox Multilingual, grand frère), mêmes réglages, même compression que
scripts/ttsFreeVoice.py + scripts/encodeExplainerAudio.py. Rien de payant.

Préparé par : npx tsx scripts/generateExplainerAudio.ts --export <dossier>  (paquet konan-voix-a-faire.zip)
Lancé par le carnet scripts/colab/konan_voix.ipynb. Reprend là où il s'est arrêté (les voix déjà faites restent).
  travaux.json = [{"text": "...", "out": "public/explainer-audio/<leçon>/<clé>-<empreinte>.m4a"}, ...]
Sortie : sortie/public/explainer-audio/... (à dézipper à la racine du projet).
"""
import json
import os
import time
import wave

import av
import numpy as np
import soundfile as sf
import torch

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "sortie")
REF = os.path.join(HERE, "grand-frere.wav")


def encode(src: str, dst: str) -> None:
    """WAV → AAC .m4a mono 32 kb/s (copie de scripts/encodeExplainerAudio.py)."""
    with wave.open(src, "rb") as w:
        rate = w.getframerate()
        channels = w.getnchannels()
        pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    if channels > 1:
        pcm = pcm.reshape(-1, channels).mean(axis=1).astype(np.int16)
    with av.open(dst, "w", format="mp4") as out:
        stream = out.add_stream("aac", rate=rate)
        stream.codec_context.bit_rate = 32000
        stream.codec_context.layout = "mono"
        frame = av.AudioFrame.from_ndarray(pcm.reshape(1, -1), format="s16", layout="mono")
        frame.sample_rate = rate
        for packet in stream.encode(frame):
            out.mux(packet)
        for packet in stream.encode(None):
            out.mux(packet)


def main() -> None:
    jobs = json.load(open(os.path.join(HERE, "travaux.json"), encoding="utf-8"))
    todo = [j for j in jobs if not os.path.exists(os.path.join(OUT, j["out"]))]
    print(f"{len(jobs)} phrase(s) dans le paquet, {len(todo)} à fabriquer", flush=True)
    if not todo:
        return
    device = "cuda" if torch.cuda.is_available() else "cpu"
    if device == "cpu":
        print("ATTENTION : pas de carte graphique, ce sera très lent. Menu Exécution > Modifier le type d'exécution > GPU T4.", flush=True)
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    t0 = time.time()
    model = ChatterboxMultilingualTTS.from_pretrained(device=device)
    print(f"modèle prêt ({device}, {time.time() - t0:.0f} s)", flush=True)
    for i, job in enumerate(todo, 1):
        t = time.time()
        # Le modèle coupe parfois la phrase avant la fin : une voix bien trop courte pour son texte est refaite
        # (autre graine), jusqu'à 3 essais ; on garde la plus longue.
        expected = len(job["text"]) / 16.0  # ≈ 16 caractères par seconde chez le grand frère
        audio = None
        for seed in (1234, 77, 4242):
            torch.manual_seed(seed)
            wav = model.generate(job["text"], language_id="fr", audio_prompt_path=REF, exaggeration=0.5, cfg_weight=0.5)
            take = wav.squeeze(0).detach().cpu().numpy()
            if audio is None or len(take) > len(audio):
                audio = take
            if len(audio) / model.sr >= 0.6 * expected:
                break
            print(f"   voix trop courte ({len(take) / model.sr:.1f} s pour ≈ {expected:.0f} s) : nouvel essai", flush=True)
        dst = os.path.join(OUT, job["out"])
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        tmp = dst[:-4] + ".wav"
        sf.write(tmp, audio, model.sr, subtype="PCM_16")
        encode(tmp, dst + ".part")
        os.replace(dst + ".part", dst)
        os.remove(tmp)
        print(f"{i}/{len(todo)} : {len(audio) / model.sr:.1f} s de voix en {time.time() - t:.0f} s", flush=True)
    print("Toutes les voix sont faites.", flush=True)


if __name__ == "__main__":
    main()
