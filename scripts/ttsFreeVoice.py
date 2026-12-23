"""
Voix GRATUITE des explications animées (fondateur, 2026-12-23 : « on va utiliser la version gratuite ») :
Chatterbox Multilingual (Resemble AI, licence MIT), qui tourne sur l'ordinateur. Il imite le grand frère à partir
d'un extrait de 10 s (scripts/voices/grand-frere.wav). Rien n'est envoyé sur internet, 0 $.

Le modèle est chargé UNE fois, puis toutes les phrases demandées sont fabriquées.
  python scripts/ttsFreeVoice.py <travaux.json>
travaux.json = [{"text": "...", "wav": "chemin/sortie.wav"}, ...]

Python à part (torch + chatterbox-tts + soundfile) : EXPLAINER_TTS_PYTHON dans generateExplainerAudio.ts.
Sans carte graphique, c'est lent (≈ 25 fois le temps de la phrase sur un vieux portable) : pour fabriquer
beaucoup de leçons, utiliser un ordinateur avec carte graphique (le script prend alors « cuda » tout seul).
"""
import json
import os
import sys
import time

import soundfile as sf
import torch

HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.environ.get("EXPLAINER_VOICE_REF") or os.path.join(HERE, "voices", "grand-frere.wav")


def main():
    jobs = json.load(open(sys.argv[1], encoding="utf-8"))
    if not jobs:
        return
    device = "cuda" if torch.cuda.is_available() else "cpu"
    if device == "cpu":
        torch.set_num_threads(max(1, os.cpu_count() or 1))
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS

    t0 = time.time()
    model = ChatterboxMultilingualTTS.from_pretrained(device=device)
    print(f"[voix gratuite] modèle prêt ({device}, {time.time() - t0:.0f} s) ; {len(jobs)} phrase(s)", flush=True)
    for i, job in enumerate(jobs, 1):
        t = time.time()
        torch.manual_seed(1234)  # même phrase → même voix
        wav = model.generate(job["text"], language_id="fr", audio_prompt_path=REF, exaggeration=0.5, cfg_weight=0.5)
        audio = wav.squeeze(0).detach().cpu().numpy()
        os.makedirs(os.path.dirname(job["wav"]), exist_ok=True)
        sf.write(job["wav"], audio, model.sr, subtype="PCM_16")
        secs = len(audio) / model.sr
        print(f"[voix gratuite] {i}/{len(jobs)} : {secs:.1f} s de voix en {time.time() - t:.0f} s", flush=True)


if __name__ == "__main__":
    main()
