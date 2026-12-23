"""
Compresse une voix WAV en AAC (.m4a, mono, 32 kb/s) pour les explications animées : ~4 Ko par seconde,
lisible sur tous les téléphones. Utilisé par scripts/generateExplainerAudio.ts.
Besoin : Python avec le paquet « av » (pip install av).
Usage : python encodeExplainerAudio.py entree.wav sortie.m4a
"""
import sys
import wave

import av
import numpy as np


def main(src: str, dst: str) -> None:
    with wave.open(src, 'rb') as w:
        rate = w.getframerate()
        channels = w.getnchannels()
        pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
    if channels > 1:
        pcm = pcm.reshape(-1, channels).mean(axis=1).astype(np.int16)
    with av.open(dst, 'w', format='mp4') as out:
        stream = out.add_stream('aac', rate=rate)
        stream.codec_context.bit_rate = 32000
        stream.codec_context.layout = 'mono'
        frame = av.AudioFrame.from_ndarray(pcm.reshape(1, -1), format='s16', layout='mono')
        frame.sample_rate = rate
        for packet in stream.encode(frame):
            out.mux(packet)
        for packet in stream.encode(None):
            out.mux(packet)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
