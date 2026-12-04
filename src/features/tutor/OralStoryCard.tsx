import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, RotateCcw, Volume2 } from 'lucide-react';
import type { OralStorySceneKey, OralStorySpec } from '../../lib/curriculum/types';
import { KonanMascot } from '../../components/common/KonanMascot';
import { soundFX } from '../../lib/audioEffects';

interface OralStoryCardProps {
  story: OralStorySpec;
}

/** Illustration vectorielle sobre et animée selon la scène historique. */
function StorySceneSvg({ sceneKey }: { sceneKey: OralStorySceneKey }) {
  if (sceneKey === 'village_chief') {
    return (
      <svg viewBox="0 0 480 210" className="w-full h-full konan-scene-enter" role="img" aria-label="Village et autorités traditionnelles d'Afrique de l'Ouest">
        <defs>
          <linearGradient id="sky-savannah" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3A5F" />
            <stop offset="55%" stopColor="#D97706" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="earth-savannah" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
        </defs>

        <rect width="480" height="210" fill="url(#sky-savannah)" />
        {/* Soleil bas et nuages lents */}
        <circle cx="385" cy="64" r="24" fill="#FCD34D" opacity="0.85" />
        <g className="konan-drift" opacity="0.35">
          <ellipse cx="95" cy="46" rx="34" ry="9" fill="#FEF3C7" />
          <ellipse cx="120" cy="44" rx="22" ry="7" fill="#FEF3C7" />
          <ellipse cx="260" cy="36" rx="30" ry="8" fill="#FEF3C7" />
        </g>

        {/* Collines lointaines */}
        <path d="M0 148 Q120 120 245 142 T480 138 L480 165 L0 165 Z" fill="#92400E" opacity="0.45" />
        {/* Sol */}
        <rect y="148" width="480" height="62" fill="url(#earth-savannah)" />

        {/* Palmiers qui oscillent doucement */}
        <g className="konan-sway" style={{ transformOrigin: '62px 150px' }}>
          <path d="M62 150 Q58 112 66 84" stroke="#451A03" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M66 84 Q42 74 30 90" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M66 84 Q48 64 36 68" stroke="#16A34A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M66 84 Q88 68 100 82" stroke="#15803D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M66 84 Q86 84 94 98" stroke="#16A34A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>

        {/* Cases traditionnelles */}
        <g transform="translate(105, 108)">
          <rect x="6" y="20" width="46" height="26" rx="2" fill="#D6A468" />
          <path d="M0 22 L29 0 L58 22 Z" fill="#78350F" />
          <rect x="23" y="29" width="12" height="17" rx="6" fill="#451A03" />
        </g>
        <g transform="translate(335, 114)">
          <rect x="5" y="18" width="40" height="22" rx="2" fill="#C89356" />
          <path d="M0 20 L25 1 L50 20 Z" fill="#713F12" />
          <rect x="19" y="26" width="10" height="14" rx="5" fill="#451A03" />
        </g>

        {/* Grand arbre à palabres au centre */}
        <g>
          <path d="M238 152 L238 106" stroke="#451A03" strokeWidth="10" strokeLinecap="round" />
          <g className="konan-sway" style={{ transformOrigin: '238px 110px' }}>
            <ellipse cx="238" cy="88" rx="56" ry="26" fill="#166534" />
            <ellipse cx="212" cy="92" rx="28" ry="18" fill="#15803D" opacity="0.9" />
            <ellipse cx="264" cy="92" rx="28" ry="18" fill="#15803D" opacity="0.9" />
          </g>
        </g>

        {/* Chef traditionnel & notables réunis sous l'arbre */}
        <g transform="translate(205, 134)">
          {/* Chef avec couronne/coiffe dorée */}
          <rect x="26" y="12" width="16" height="22" rx="5" fill="#F59E0B" />
          <circle cx="34" cy="6" r="6.5" fill="#451A03" />
          <path d="M28 3 L34 -2 L40 3 Z" fill="#FDE047" />
          {/* Notables */}
          <rect x="4" y="15" width="12" height="19" rx="4" fill="#0EA5E9" />
          <circle cx="10" cy="10" r="5" fill="#451A03" />
          <rect x="52" y="15" width="12" height="19" rx="4" fill="#10B981" />
          <circle cx="58" cy="10" r="5" fill="#451A03" />
        </g>
      </svg>
    );
  }

  if (sceneKey === 'colonial_treaty') {
    return (
      <svg viewBox="0 0 480 210" className="w-full h-full konan-scene-enter" role="img" aria-label="Carte schématique et arrivée du système britannique de Lord Lugard">
        <defs>
          <linearGradient id="bg-map" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>
        </defs>
        <rect width="480" height="210" fill="url(#bg-map)" />

        {/* Grille cartographique discrète */}
        <g stroke="#334155" strokeWidth="0.7" opacity="0.5">
          <line x1="0" y1="52" x2="480" y2="52" />
          <line x1="0" y1="105" x2="480" y2="105" />
          <line x1="0" y1="158" x2="480" y2="158" />
          <line x1="120" y1="0" x2="120" y2="210" />
          <line x1="240" y1="0" x2="240" y2="210" />
          <line x1="360" y1="0" x2="360" y2="210" />
        </g>

        {/* Silhouette stylisée de l'Afrique de l'Ouest */}
        <path
          d="M72 62 Q150 48 250 56 Q340 60 398 86 Q418 124 385 154 Q315 148 245 158 Q155 162 88 134 Q60 100 72 62 Z"
          fill="#1E3A5F"
          stroke="#38BDF8"
          strokeWidth="1.5"
          opacity="0.9"
        />

        {/* Route tracée vers Nigeria du Nord & Gold Coast */}
        <path
          d="M178 134 Q238 108 326 98"
          fill="none"
          stroke="#F5C451"
          strokeWidth="2.8"
          strokeLinecap="round"
          className="konan-route-draw"
        />

        {/* Repère Gold Coast */}
        <circle cx="178" cy="134" r="6" fill="#F5C451" />
        <text x="178" y="152" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">
          Gold Coast
        </text>

        {/* Repère Nigeria du Nord */}
        <circle cx="326" cy="98" r="7" fill="#38BDF8" />
        <circle cx="326" cy="98" r="13" fill="none" stroke="#38BDF8" strokeWidth="1.2" opacity="0.55" />
        <text x="326" y="82" textAnchor="middle" fill="#E0F2FE" fontSize="11" fontWeight="700">
          Nigeria du Nord (1900)
        </text>

        {/* Cartouche Lord Lugard */}
        <g transform="translate(26, 20)">
          <rect width="176" height="44" rx="10" fill="#0F172A" stroke="#475569" strokeWidth="1" />
          <text x="14" y="20" fill="#F8FAFC" fontSize="11.5" fontWeight="800">Lord Frédéric Lugard</text>
          <text x="14" y="35" fill="#94A3B8" fontSize="10">Gouverneur · 1900 – 1919</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 480 210" className="w-full h-full konan-scene-enter" role="img" aria-label="Conseil d'association entre autorités britanniques et chefs traditionnels">
      <defs>
        <linearGradient id="hall-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>
      <rect width="480" height="210" fill="url(#hall-bg)" />

      {/* Arches du conseil */}
      <path d="M40 165 L40 72 Q120 34 200 72 L200 165" fill="#1E293B" stroke="#334155" strokeWidth="2" />
      <path d="M280 165 L280 72 Q360 34 440 72 L440 165" fill="#1E293B" stroke="#334155" strokeWidth="2" />

      {/* Sol & Table de conseil commune */}
      <rect y="162" width="480" height="48" fill="#0B1322" />
      <rect x="115" y="128" width="250" height="16" rx="4" fill="#92400E" />
      <rect x="140" y="144" width="12" height="22" fill="#78350F" />
      <rect x="328" y="144" width="12" height="22" fill="#78350F" />

      {/* Autorité britannique à gauche */}
      <g transform="translate(152, 82)">
        <rect x="0" y="20" width="24" height="26" rx="6" fill="#38BDF8" />
        <circle cx="12" cy="12" r="8" fill="#FDE68A" />
        <rect x="3" y="2" width="18" height="4" rx="2" fill="#CBD5E1" />
        <text x="12" y="-6" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontWeight="700">Britannique</text>
      </g>

      {/* Poignée / lien d'association au centre */}
      <g>
        <rect x="218" y="114" width="44" height="14" rx="4" fill="#FEF3C7" />
        <line x1="224" y1="120" x2="256" y2="120" stroke="#B45309" strokeWidth="1.8" />
        <text x="240" y="102" textAnchor="middle" fill="#F5C451" fontSize="10" fontWeight="800">Association</text>
      </g>

      {/* Chef traditionnel / Émir à droite */}
      <g transform="translate(304, 82)">
        <rect x="0" y="20" width="24" height="26" rx="6" fill="#F59E0B" />
        <circle cx="12" cy="12" r="8" fill="#78350F" />
        <path d="M5 6 L12 0 L19 6 Z" fill="#FDE047" />
        <text x="12" y="-6" textAnchor="middle" fill="#FDE68A" fontSize="9.5" fontWeight="700">Chef local</text>
      </g>

      {/* Deux missions clés en bas */}
      <g transform="translate(120, 174)">
        <rect width="112" height="24" rx="12" fill="#064E3B" stroke="#10B981" strokeWidth="1" />
        <text x="56" y="16" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="700">Justice locale</text>
      </g>
      <g transform="translate(248, 174)">
        <rect width="112" height="24" rx="12" fill="#1E3A8A" stroke="#38BDF8" strokeWidth="1" />
        <text x="56" y="16" textAnchor="middle" fill="#BAE6FD" fontSize="10" fontWeight="700">Collecte d'impôts</text>
      </g>
    </svg>
  );
}

export const OralStoryCard: React.FC<OralStoryCardProps> = ({ story }) => {
  const [beatIndex, setBeatIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [heardCompleted, setHeardCompleted] = useState(false);
  const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const playRunRef = useRef(0);

  const beats = story.beats;
  const currentBeat = beats[beatIndex] ?? beats[0];
  const isLastBeat = beatIndex >= beats.length - 1;

  const stopVoice = useCallback(() => {
    playRunRef.current += 1;
    setIsSpeaking(false);
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel error
      }
    }
  }, [speechSupported]);

  const speakFrom = useCallback((startIndex: number) => {
    if (!speechSupported || !beats[startIndex]) return;
    playRunRef.current += 1;
    const runId = playRunRef.current;

    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser cancel error
    }

    const playBeat = (idx: number) => {
      if (playRunRef.current !== runId || idx >= beats.length) {
        if (playRunRef.current === runId) {
          setIsSpeaking(false);
          setHeardCompleted(true);
        }
        return;
      }

      setBeatIndex(idx);
      setIsSpeaking(true);

      const utterance = new SpeechSynthesisUtterance(beats[idx].narration);
      utterance.lang = 'fr-FR';
      utterance.rate = 0.98;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices?.() ?? [];
      const frVoice = voices.find((v) => v.lang.toLowerCase().startsWith('fr'));
      if (frVoice) utterance.voice = frVoice;

      utterance.onend = () => {
        if (playRunRef.current !== runId) return;
        if (idx + 1 < beats.length) {
          window.setTimeout(() => playBeat(idx + 1), 280);
        } else {
          setIsSpeaking(false);
          setHeardCompleted(true);
          try { soundFX.playCheckmarkPop(); } catch { /* noop */ }
        }
      };

      utterance.onerror = () => {
        if (playRunRef.current === runId) {
          setIsSpeaking(false);
        }
      };

      window.speechSynthesis.speak(utterance);
    };

    playBeat(startIndex);
  }, [beats, speechSupported]);

  useEffect(() => {
    return () => {
      playRunRef.current += 1;
      if (speechSupported) {
        try { window.speechSynthesis.cancel(); } catch { /* noop */ }
      }
    };
  }, [speechSupported]);

  const goToBeat = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(beats.length - 1, nextIdx));
    const wasPlaying = isSpeaking;
    stopVoice();
    setBeatIndex(clamped);
    if (clamped === beats.length - 1) setHeardCompleted(true);
    if (wasPlaying) speakFrom(clamped);
  };

  if (!currentBeat) return null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-slate-900/80 overflow-hidden shadow-xs">
      {/* En-tête sobre */}
      <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 bg-white/80 dark:bg-slate-950/50">
        <div className="min-w-0">
          <div className="text-[11px] font-black uppercase tracking-wider text-amber-700 dark:text-amber-300">
            Récit oral illustré {story.era ? `· ${story.era}` : ''}
          </div>
          <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
            {story.title}
          </div>
        </div>
        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">
          Scène {beatIndex + 1} / {beats.length}
        </span>
      </div>

      {/* Scène animée */}
      <div className="relative aspect-[16/7] w-full bg-slate-900 overflow-hidden">
        <StorySceneSvg key={currentBeat.id} sceneKey={currentBeat.sceneKey} />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-2.5 py-1 rounded-lg bg-slate-950/75 text-white text-[11px] font-semibold backdrop-blur-xs border border-white/10">
            {currentBeat.caption}
          </span>
          {isSpeaking && (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/75 border border-white/10 text-amber-300 text-[11px] font-bold">
              <span className="inline-flex items-end gap-0.5 h-3">
                <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '0ms' }} />
                <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '180ms' }} />
                <span className="w-0.5 h-3 bg-amber-300 rounded-full konan-wave" style={{ animationDelay: '340ms' }} />
              </span>
              En lecture
            </span>
          )}
        </div>
      </div>

      {/* Contrôles audio & narration lisible */}
      <div className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {speechSupported && (
              <button
                type="button"
                onClick={() => (isSpeaking ? stopVoice() : speakFrom(beatIndex))}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                  isSpeaking
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200 border border-amber-300 dark:border-amber-400/40'
                    : 'bg-sky-600 hover:bg-sky-700 text-white shadow-xs'
                }`}
              >
                {isSpeaking ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                <span>{isSpeaking ? 'Mettre en pause' : 'Écouter le récit'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                stopVoice();
                setBeatIndex(0);
                if (speechSupported) speakFrom(0);
              }}
              title="Recommencer depuis la scène 1"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Rejouer</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={beatIndex === 0}
              onClick={() => goToBeat(beatIndex - 1)}
              aria-label="Scène précédente"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1 px-1">
              {beats.map((b, i) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => goToBeat(i)}
                  aria-label={`Aller à la scène ${i + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === beatIndex
                      ? 'w-5 bg-sky-600 dark:bg-sky-400'
                      : 'w-2 bg-slate-300 dark:bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              disabled={isLastBeat}
              onClick={() => goToBeat(beatIndex + 1)}
              aria-label="Scène suivante"
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-35 cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-white dark:bg-slate-950/60 border border-slate-200/80 dark:border-white/10 p-3 space-y-1">
          <div className="text-xs font-extrabold text-slate-900 dark:text-white">
            {currentBeat.heading}
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {currentBeat.narration}
          </p>
          {!speechSupported && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
              Lecture vocale indisponible sur ce navigateur — fais défiler les scènes avec les flèches.
            </p>
          )}
        </div>

        {(isLastBeat || heardCompleted) && (
          <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-sky-50/90 dark:bg-sky-950/35 border border-sky-200 dark:border-sky-400/25 konan-scene-enter">
            <div className="shrink-0">
              <KonanMascot pose={heardCompleted ? 'jump' : 'notes'} size={40} />
            </div>
            <p className="text-xs font-semibold text-sky-950 dark:text-sky-100 leading-snug">
              {story.konanPrompt}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
