import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Calculator, Check, ChevronRight, Copy, History, Volume2, VolumeX } from 'lucide-react';
import koneSeriousImg from '../../assets/kone-calculator-serious.webp';
import { CalculatorBootIntro } from './CalculatorBootIntro';
import { CalculatorDisplay } from './CalculatorDisplay';
import { CalculatorHistorySheet, type CalcHistoryItem } from './CalculatorHistorySheet';
import { CalculatorKeypad, type CalcMode } from './CalculatorKeypad';
import { EquationPanel } from './EquationPanel';
import {
  backspaceDoc,
  cloneDoc,
  createEmptyDocument,
  evaluateDocument,
  insertComma,
  insertConstant,
  insertDigit,
  insertFraction,
  insertFunction,
  insertOperator,
  insertParen,
  insertPostfix,
  insertPower,
  insertSmartParen,
  insertSqrt,
  moveCursor,
  setCursor,
  summarizeSlotPlain,
  type AngleUnit,
  type CalcBinaryOp,
  type CalcDocument,
  type CalcEvalResult,
  type CalcFuncName,
  type ExactFraction,
} from './mathEngine';
import { shouldShowCalculator, type CalculatorQuestionContext } from './shouldShowCalculator';
import {
  calcSound,
  hasSeenCalculatorIntro,
  isCalculatorSoundMuted,
  markCalculatorIntroSeen,
  setCalculatorSoundMuted,
} from './soundEngine';
import './konanCalculator.css';

export interface KonanCalculatorDrawerProps {
  /** Contexte de la question courante : détermine automatiquement si la calculatrice est pertinente. */
  questionContext: CalculatorQuestionContext | null | undefined;
  /**
   * Où afficher le tiroir (par défaut : la page). Les explications animées passent leur propre lecteur : en plein
   * écran, seul l'élément mis en plein écran est visible, un tiroir ajouté à la page n'apparaîtrait pas.
   */
  portalContainer?: HTMLElement | null;
  /** Hauteur de la languette (classes). Les explications animées la montent : à 42 % elle cachait le dessin. */
  tabTopClass?: string;
}

const SWIPE_THRESHOLD_PX = 60;
const ANDROID_EDGE_GUARD_PX = 24;
const MAX_HISTORY = 15;

/**
 * Fallback SVG statique de Koné sérieux (cube bleu + K + lunettes rondes + tablette)
 * utilisé uniquement si l'asset PNG ne se chargeait pas. Strictement immobile.
 */
const KoneSeriousFallbackSvg: React.FC = () => (
  <svg viewBox="0 0 64 64" className="w-10 h-10 select-none" aria-hidden="true">
    {/* Cube 3D bleu KONAN */}
    <polygon points="10,18 32,8 54,18 32,27" fill="#60A5FA" stroke="#0A1128" strokeWidth="2.2" />
    <polygon points="10,18 32,27 32,52 10,42" fill="#2563EB" stroke="#0A1128" strokeWidth="2.2" />
    <polygon points="32,27 54,18 54,42 32,52" fill="#38BDF8" stroke="#0A1128" strokeWidth="2.2" />
    {/* Lettre K sur la face gauche */}
    <path d="M16 26 V39 M16 32.5 L24 27 M18 32 L24.5 39.5" stroke="#0A1128" strokeWidth="2.6" strokeLinecap="round" />
    {/* Sourcils sérieux concentrés */}
    <path d="M35 28 L41 30 M51 27 L45 29.5" stroke="#0A1128" strokeWidth="2.2" strokeLinecap="round" />
    {/* Lunettes rondes sombres de mathématicien */}
    <circle cx="38.5" cy="34" r="4.2" fill="#0F172A" fillOpacity="0.35" stroke="#0A1128" strokeWidth="2.2" />
    <circle cx="48.5" cy="33" r="4.2" fill="#0F172A" fillOpacity="0.35" stroke="#0A1128" strokeWidth="2.2" />
    <line x1="42.7" y1="33.5" x2="44.3" y2="33.2" stroke="#0A1128" strokeWidth="2" />
    <circle cx="38.8" cy="34" r="1.4" fill="#0A1128" />
    <circle cx="48.8" cy="33" r="1.4" fill="#0A1128" />
    {/* Petite bouche calme concentrée */}
    <line x1="41" y1="43" x2="46.5" y2="42.5" stroke="#0A1128" strokeWidth="2" strokeLinecap="round" />
    {/* Tablette numérique tenue en bas */}
    <rect x="20" y="45" width="16" height="11" rx="2" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.6" />
  </svg>
);

export const KonanCalculatorDrawer: React.FC<KonanCalculatorDrawerProps> = ({ questionContext, portalContainer, tabTopClass = 'top-[42%]' }) => {
  const shouldShow = useMemo(() => shouldShowCalculator(questionContext), [questionContext]);

  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<CalcMode>('standard');
  const [angleUnit, setAngleUnit] = useState<AngleUnit>('DEG');
  const [muted, setMuted] = useState<boolean>(() => isCalculatorSoundMuted());

  const [doc, setDoc] = useState<CalcDocument>(() => createEmptyDocument());
  const [committedResult, setCommittedResult] = useState<CalcEvalResult | null>(null);
  const [preferFraction, setPreferFraction] = useState(false);
  const [ansState, setAnsState] = useState<{ val: number; frac: ExactFraction | null }>({ val: 0, frac: null });

  const [history, setHistory] = useState<CalcHistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const [clearSweepNonce, setClearSweepNonce] = useState(0);
  const [resultPopNonce, setResultPopNonce] = useState(0);

  // Séquence d'ouverture unique ("Boot Tech" ~850 ms) : jouée UNE SEULE FOIS dans toute la vie de l'app
  const [playingBootIntro, setPlayingBootIntro] = useState(false);
  const [keypadRevealActive, setKeypadRevealActive] = useState(false);
  const [hasEverBooted, setHasEverBooted] = useState<boolean>(() => hasSeenCalculatorIntro());

  // Suivi fluide du geste tactile (ouverture → deltaX > 0, fermeture ← deltaX < 0)
  const [dragOffsetPx, setDragOffsetPx] = useState<number | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const effectiveOpen = shouldShow && isOpen;

  /** Ouvre le tiroir en appliquant strictement la règle « intro 1 seule fois » (localStorage konan_calc_intro_seen). */
  const openCalculatorDrawer = useCallback(() => {
    if (!hasSeenCalculatorIntro()) {
      // Marque IMMÉDIATEMENT comme vu dès t = 0 ms (même si l'élève ferme, passe ou quitte la leçon)
      markCalculatorIntroSeen();
      setHasEverBooted(true);
      setPlayingBootIntro(true);
      setKeypadRevealActive(false);
    } else {
      setHasEverBooted(true);
      setPlayingBootIntro(false);
      calcSound.switchTab();
    }
    setIsOpen(true);
  }, []);

  const closeCalculatorDrawer = useCallback(() => {
    setPlayingBootIntro(false);
    setKeypadRevealActive(false);
    setIsOpen(false);
  }, []);

  // Accessibilité clavier (Échap ferme le tiroir)
  useEffect(() => {
    if (!effectiveOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showHistory) setShowHistory(false);
        else closeCalculatorDrawer();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [effectiveOpen, showHistory, closeCalculatorDrawer]);

  // =========================================================================
  // GESTE D'OUVERTURE GLOBAL : GLISSEMENT VERS LA DROITE (→, deltaX > 60px)
  // Protège le geste « Retour » d'Android (startX > 24px) et le scroll vertical (pan-y).
  // =========================================================================
  useEffect(() => {
    if (!shouldShow || effectiveOpen) return;

    let tracking = false;
    let lockedAxis: 'x' | 'y' | null = null;
    let startX = 0;
    let startY = 0;

    const isInsideHorizontallyScrollable = (target: EventTarget | null): boolean => {
      let el = target instanceof HTMLElement ? target : null;
      while (el && el !== document.body) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') return true;
        const style = window.getComputedStyle(el);
        if ((style.overflowX === 'auto' || style.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 8) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      // Accepte tout départ dans la zone de la question au-delà des 24 px du bord système Android
      if (touch.clientX <= ANDROID_EDGE_GUARD_PX) return;
      if (isInsideHorizontallyScrollable(e.target)) return;

      tracking = true;
      lockedAxis = null;
      startX = touch.clientX;
      startY = touch.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!tracking || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!lockedAxis) {
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
        // Mouvement nettement horizontal vers la DROITE (→) : |deltaX| > |deltaY| * 1.5 et deltaX > 0
        if (dx > 0 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          lockedAxis = 'x';
        } else {
          lockedAxis = 'y';
          tracking = false;
          return;
        }
      }

      if (lockedAxis === 'x') {
        const w = drawerRef.current?.offsetWidth || Math.min(window.innerWidth * 0.91, 392);
        const clampedOpenPx = Math.max(0, Math.min(w, dx));
        // Position par rapport à l'état ouvert (0 = ouvert, -w = fermé)
        setDragOffsetPx(-w + clampedOpenPx);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!tracking) return;
      tracking = false;
      if (lockedAxis === 'x') {
        const endTouch = e.changedTouches[0];
        const dx = endTouch ? endTouch.clientX - startX : 0;
        setDragOffsetPx(null);
        if (dx > SWIPE_THRESHOLD_PX) {
          openCalculatorDrawer();
        }
      }
      lockedAxis = null;
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [shouldShow, effectiveOpen, openCalculatorDrawer]);

  // Geste direct sur la languette gauche (tirer vers la droite →)
  const tabTouchRef = useRef<{ startX: number; moved: boolean } | null>(null);
  const onTabTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    tabTouchRef.current = { startX: e.touches[0].clientX, moved: false };
  };
  const onTabTouchMove = (e: React.TouchEvent) => {
    if (!tabTouchRef.current || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - tabTouchRef.current.startX;
    if (dx > 8) {
      tabTouchRef.current.moved = true;
      const w = drawerRef.current?.offsetWidth || Math.min(window.innerWidth * 0.91, 392);
      setDragOffsetPx(-w + Math.max(0, Math.min(w, dx)));
    }
  };
  const onTabTouchEnd = (e: React.TouchEvent) => {
    if (!tabTouchRef.current) return;
    const dx = (e.changedTouches[0]?.clientX ?? tabTouchRef.current.startX) - tabTouchRef.current.startX;
    const wasMoved = tabTouchRef.current.moved;
    tabTouchRef.current = null;
    setDragOffsetPx(null);
    if (!wasMoved || dx > 30) {
      openCalculatorDrawer();
    }
  };

  // Geste de FERMETURE sur le tiroir ouvert : glisser vers la GAUCHE (←, deltaX < -60px)
  const closeTouchRef = useRef<{ startX: number; startY: number; axis: 'x' | 'y' | null } | null>(null);
  const onDrawerTouchStart = (e: React.TouchEvent) => {
    if (!isOpen || e.touches.length !== 1) return;
    closeTouchRef.current = {
      startX: e.touches[0].clientX,
      startY: e.touches[0].clientY,
      axis: null,
    };
  };
  const onDrawerTouchMove = (e: React.TouchEvent) => {
    const st = closeTouchRef.current;
    if (!st || !isOpen || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - st.startX;
    const dy = e.touches[0].clientY - st.startY;
    if (!st.axis) {
      if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
      st.axis = dx < 0 && Math.abs(dx) > Math.abs(dy) * 1.4 ? 'x' : 'y';
    }
    if (st.axis === 'x') {
      const w = drawerRef.current?.offsetWidth || 360;
      setDragOffsetPx(Math.max(-w, Math.min(0, dx)));
    }
  };
  const onDrawerTouchEnd = (e: React.TouchEvent) => {
    const st = closeTouchRef.current;
    closeTouchRef.current = null;
    if (!st || st.axis !== 'x') return;
    const dx = (e.changedTouches[0]?.clientX ?? st.startX) - st.startX;
    setDragOffsetPx(null);
    if (dx < -SWIPE_THRESHOLD_PX) {
      calcSound.switchTab();
      closeCalculatorDrawer();
    }
  };

  // Évaluation temps réel sécurisée (lenientPreview = true)
  const liveEval = useMemo(
    () =>
      evaluateDocument(doc, {
        angleUnit,
        ansValue: ansState.val,
        ansFraction: ansState.frac,
        lenientPreview: true,
      }),
    [doc, angleUnit, ansState],
  );

  // Actions d'édition (toute nouvelle saisie efface l'état « figé » pour reprendre l'aperçu temps réel)
  const mutateDoc = useCallback((updater: (prev: CalcDocument) => CalcDocument) => {
    setCommittedResult(null);
    setDoc(updater);
  }, []);

  const handleDigit = (d: string) => {
    calcSound.digit();
    mutateDoc((prev) => insertDigit(prev, d));
  };

  const handleComma = () => {
    calcSound.digit();
    mutateDoc((prev) => insertComma(prev));
  };

  const handleOperator = (op: CalcBinaryOp) => {
    calcSound.operator();
    mutateDoc((prev) => insertOperator(prev, op));
  };

  const handlePostfix = (op: '!' | '°' | '%') => {
    calcSound.operator();
    mutateDoc((prev) => insertPostfix(prev, op));
  };

  const handleConstant = (c: 'pi' | 'e' | 'ans') => {
    calcSound.operator();
    mutateDoc((prev) => insertConstant(prev, c));
  };

  const handleParen = (side: '(' | ')') => {
    calcSound.operator();
    mutateDoc((prev) => insertParen(prev, side));
  };

  const handleSmartParen = () => {
    calcSound.operator();
    mutateDoc((prev) => insertSmartParen(prev));
  };

  const handleFraction = () => {
    calcSound.operator();
    mutateDoc((prev) => insertFraction(prev));
  };

  const handleSqrt = () => {
    calcSound.operator();
    mutateDoc((prev) => insertSqrt(prev));
  };

  const handlePower = (presetSquared: boolean) => {
    calcSound.operator();
    mutateDoc((prev) => insertPower(prev, presetSquared));
  };

  const handleFunction = (fn: CalcFuncName) => {
    calcSound.operator();
    mutateDoc((prev) => insertFunction(prev, fn));
  };

  const handleBackspace = () => {
    calcSound.digit();
    mutateDoc((prev) => backspaceDoc(prev));
  };

  const handleClear = () => {
    calcSound.clearOrError();
    setCommittedResult(null);
    setPreferFraction(false);
    setClearSweepNonce((n) => n + 1);
    setDoc(createEmptyDocument());
  };

  const handleToggleSD = () => {
    const active = committedResult || liveEval;
    if (active.ok && active.hasNonIntegerFraction) {
      calcSound.switchTab();
      setPreferFraction((v) => !v);
      setResultPopNonce((n) => n + 1);
    } else {
      calcSound.digit();
    }
  };

  const handleEquals = () => {
    const strict = evaluateDocument(doc, {
      angleUnit,
      ansValue: ansState.val,
      ansFraction: ansState.frac,
      lenientPreview: false,
    });
    if (strict.empty) return;

    setCommittedResult(strict);
    setResultPopNonce((n) => n + 1);

    if (!strict.ok) {
      calcSound.clearOrError();
      return;
    }

    calcSound.equals();
    setAnsState({ val: strict.value, frac: strict.fraction });

    const exprSummary = summarizeSlotPlain(doc.root);
    if (exprSummary) {
      const entry: CalcHistoryItem = {
        id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        expressionText: exprSummary,
        decimalText: strict.decimalText,
        fractionText: strict.fractionText,
        fraction: strict.fraction,
        value: strict.value,
        docSnapshot: cloneDoc(doc),
        timestamp: Date.now(),
      };
      setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY));
    }
  };

  const handleCopyResult = async () => {
    const active = committedResult || liveEval;
    if (!active.ok) return;
    const textToCopy =
      preferFraction && active.hasNonIntegerFraction && active.fractionText
        ? active.fractionText
        : active.decimalText;
    try {
      await navigator.clipboard.writeText(textToCopy);
      calcSound.switchTab();
      setCopiedToast(true);
      window.setTimeout(() => setCopiedToast(false), 1800);
    } catch {
      // Clipboard bloqué
    }
  };

  const handleToggleSound = () => {
    const next = !muted;
    setMuted(next);
    setCalculatorSoundMuted(next);
    if (!next) calcSound.switchTab();
  };

  if (!shouldShow || typeof document === 'undefined') {
    return null;
  }

  const isDragging = dragOffsetPx !== null;
  const drawerTransform = isDragging
    ? `translate3d(${dragOffsetPx}px, 0, 0)`
    : isOpen
      ? 'translate3d(0, 0, 0)'
      : 'translate3d(-105%, 0, 0)';

  const showOverlay = isOpen || isDragging;
  const drawerWidthEstimate = 360;
  const backdropOpacity = isDragging
    ? Math.max(0, Math.min(1, 1 + dragOffsetPx / drawerWidthEstimate))
    : isOpen
      ? 1
      : 0;

  return createPortal(
    <>
      {/* =====================================================================
          LANGUETTE LUMINEUSE CYAN SUR LE BORD GAUCHE (QUAND FERMÉ)
          Ouvrable d'un tap OU en tirant vers la droite (→).
          Téléphone : languette fine (icône seule, 23 px) qui tient dans la marge, pour ne jamais cacher le début
          d'une réponse (« 320 000 F » se lisait « 20 000 F ») ; la zone à toucher, elle, reste large (36 px).
          ===================================================================== */}
      {!isOpen && !isDragging && (
        <button
          type="button"
          onClick={openCalculatorDrawer}
          onTouchStart={onTabTouchStart}
          onTouchMove={onTabTouchMove}
          onTouchEnd={onTabTouchEnd}
          aria-label="Ouvrir la Calculatrice KONAN (glisser vers la droite)"
          title="Calculatrice KONAN (glisser →)"
          className={`fixed left-0 ${tabTopClass} -translate-y-1/2 z-[115] flex items-center gap-0.5 pl-1.5 pr-2 py-3 rounded-r-2xl bg-[#0A1128]/92 hover:bg-[#0F172A] border border-l-0 border-[#38BDF8]/65 text-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.32)] max-lg:gap-0 max-lg:pl-0.5 max-lg:pr-1 max-lg:py-5 max-lg:rounded-r-xl max-lg:shadow-[0_0_8px_rgba(56,189,248,0.25)] max-lg:before:absolute max-lg:before:-inset-y-1 max-lg:before:left-0 max-lg:before:w-9 max-lg:before:content-[''] backdrop-blur-md transition-transform active:scale-95 cursor-pointer touch-none select-none`}
        >
          <Calculator className="w-4 h-4 shrink-0" />
          <ChevronRight className="hidden lg:block w-3.5 h-3.5 -ml-0.5 opacity-85 shrink-0" />
        </button>
      )}

      {/* =====================================================================
          FOND ASSOMBRI & FLOUTÉ (LAISSE VOIR LA BANDE DU QCM À DROITE)
          ===================================================================== */}
      <div
        aria-hidden={!isOpen}
        onClick={() => {
          if (isOpen) {
            calcSound.switchTab();
            closeCalculatorDrawer();
          }
        }}
        style={{
          opacity: backdropOpacity,
          pointerEvents: showOverlay ? 'auto' : 'none',
        }}
        className={`fixed inset-0 z-[118] bg-slate-950/55 backdrop-blur-[3px] ${
          isDragging ? '' : 'konan-calc-backdrop-fade'
        }`}
      />

      {/* =====================================================================
          TIROIR CALCULATRICE KONAN — ANCRÉ À GAUCHE, GLISSE GAUCHE → DROITE
          ===================================================================== */}
      <aside
        ref={drawerRef}
        role="dialog"
        aria-modal={isOpen}
        aria-hidden={!isOpen && !isDragging}
        aria-label="Calculatrice scientifique KONAN"
        onTouchStart={onDrawerTouchStart}
        onTouchMove={onDrawerTouchMove}
        onTouchEnd={onDrawerTouchEnd}
        style={{
          transform: drawerTransform,
          height: '100dvh',
          paddingTop: 'max(0.65rem, env(safe-area-inset-top, 0px))',
          paddingBottom: 'max(0.65rem, env(safe-area-inset-bottom, 0px))',
        }}
        className={`keep-dark fixed top-0 left-0 z-[120] w-[90vw] max-w-[388px] rounded-r-[30px] bg-gradient-to-b from-[#0A1128]/96 via-[#0D1630]/96 to-[#0F172A]/98 backdrop-blur-2xl border-r-[1.5px] border-y-[1.5px] border-[#38BDF8]/50 ${isOpen || isDragging ? 'shadow-[12px_0_40px_rgba(2,6,23,0.78)]' : ''} flex flex-col px-3 sm:px-4 select-none ${
          isDragging ? '' : hasEverBooted && !playingBootIntro ? 'konan-calc-drawer-fast' : 'konan-calc-drawer-spring'
        }`}
      >
        {/* Poignée verticale lumineuse cyan sur le BORD DROIT (fidèle à la maquette) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[2.5px] top-[53%] -translate-y-1/2 w-[5px] h-16 rounded-full bg-[#38BDF8] shadow-[0_0_14px_#38BDF8] z-50"
        />

        {/* Séquence d'ouverture technologique UNIQUE (~850 ms, jouée 1 seule fois grâce à konan_calc_intro_seen) */}
        {playingBootIntro && (
          <CalculatorBootIntro
            muted={muted}
            imgFailed={imgFailed}
            fallbackMascot={<KoneSeriousFallbackSvg />}
            onImgError={() => setImgFailed(true)}
            onToggleSound={handleToggleSound}
            onCloseDrawer={() => {
              calcSound.switchTab();
              closeCalculatorDrawer();
            }}
            onStartExit={() => setKeypadRevealActive(true)}
            onComplete={() => {
              setKeypadRevealActive(true);
              setPlayingBootIntro(false);
            }}
          />
        )}

        <div className={`flex-1 min-h-0 flex flex-col ${keypadRevealActive ? 'konan-calc-keypad-reveal' : ''}`}>
        {/* ===================================================================
            1. EN-TÊTE DU TIROIR (UNE SEULE LIGNE PROPRE)
               Gauche : point rouge corail • Centre : Standard | f(x) • Droite : Son + Koné sérieux IMMOBILE
            =================================================================== */}
        <header className="flex items-center justify-between gap-2 pb-2 shrink-0">
          {/* Point rouge corail de fermeture */}
          <button
            type="button"
            onClick={() => {
              calcSound.switchTab();
              closeCalculatorDrawer();
            }}
            aria-label="Fermer la calculatrice"
            title="Fermer (ou glisser ←)"
            className="group p-2 -ml-1.5 rounded-full flex items-center justify-center cursor-pointer"
          >
            <span className="w-3.5 h-3.5 rounded-full bg-[#F87171] group-hover:bg-[#EF4444] shadow-[0_0_10px_rgba(248,113,113,0.65)] ring-2 ring-[#EF4444]/30 block transition-transform group-active:scale-90" />
          </button>

          {/* Sélecteur pilule Standard | f(x) | Équations (fondateur 2026-12-22 : résoudre les équations du cours) */}
          <div
            role="tablist"
            aria-label="Mode de la calculatrice"
            className="flex min-w-0 p-1 gap-0.5 rounded-full bg-[#131D36] border border-slate-700/80"
          >
            {([
              ['standard', 'Standard'],
              ['scientific', 'f(x)'],
              ['equations', 'Équations'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                onClick={() => {
                  calcSound.switchTab();
                  setMode(id);
                }}
                className={`px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-[11.5px] font-extrabold tracking-tight whitespace-nowrap transition-colors cursor-pointer ${
                  mode === id ? 'bg-[#2563EB] text-white shadow-[0_0_12px_rgba(37,99,235,0.55)]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Haut-parleur blanc ON/OFF + Mascotte Koné sérieux (100 % IMMOBILE) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={muted ? 'Activer le son des touches' : 'Couper le son des touches'}
              title={muted ? 'Son coupé' : 'Son activé'}
              className="p-1.5 rounded-xl bg-slate-800/70 hover:bg-slate-700/80 text-white/90 border border-slate-700/70 cursor-pointer active:scale-95"
            >
              {muted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-white" />}
            </button>

            {/* KONÉ SÉRIEUX : AUCUNE ANIMATION, 100 % STATIQUE */}
            <div className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center shrink-0 pointer-events-none select-none">
              {imgFailed ? (
                <KoneSeriousFallbackSvg />
              ) : (
                <img
                  src={koneSeriousImg}
                  alt="Koné concentré"
                  draggable={false}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        </header>

        {mode === 'equations' ? (
          <EquationPanel questionPrompt={questionContext?.prompt} />
        ) : (
        <>
        {/* ===================================================================
            2. ÉCRAN D'AFFICHAGE MATHÉMATIQUE NATUREL
            =================================================================== */}
        <CalculatorDisplay
          doc={doc}
          evalResult={liveEval}
          committedResult={committedResult}
          preferFractionResult={preferFraction}
          angleUnit={angleUnit}
          clearSweepNonce={clearSweepNonce}
          resultPopNonce={resultPopNonce}
          questionPrompt={questionContext?.prompt}
          onToggleAngleUnit={(u) => {
            if (u !== angleUnit) {
              calcSound.switchTab();
              setAngleUnit(u);
              setCommittedResult(null);
            }
          }}
          onFocusSlot={(slotId, index) => {
            calcSound.switchTab();
            setDoc((prev) => setCursor(prev, slotId, index));
          }}
          onMoveCursor={(dir) => {
            calcSound.switchTab();
            setDoc((prev) => moveCursor(prev, dir));
          }}
          onToggleFractionDisplay={handleToggleSD}
        />

        {/* Trait lumineux cyan signature KONAN */}
        <div
          aria-hidden="true"
          className="my-2 h-[1.5px] w-full rounded-full bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_10px_#38BDF8] shrink-0"
        />

        {/* ===================================================================
            3. BARRE UTILITAIRE : Historique • Copier
            =================================================================== */}
        <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
          <div className="inline-flex items-center rounded-full bg-[#131D36]/90 border border-slate-700/75 px-1.5 py-0.5 text-[11px] font-bold text-slate-300">
            <button
              type="button"
              onClick={() => {
                calcSound.switchTab();
                setShowHistory((v) => !v);
              }}
              className={`px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                showHistory ? 'bg-[#2563EB] text-white' : 'hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Historique{history.length > 0 ? ` (${history.length})` : ''}</span>
            </button>

            <span className="text-slate-600 px-0.5 select-none">•</span>

            <button
              type="button"
              onClick={handleCopyResult}
              disabled={!(committedResult || liveEval).ok}
              className="px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 hover:text-white disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              {copiedToast ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copié !</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>Copier</span>
                </>
              )}
            </button>
          </div>

          <span className="text-[10px] text-slate-500 font-semibold hidden xs:inline">
            Glisser ← pour fermer
          </span>
        </div>

        {/* ===================================================================
            4. CLAVIER TACTILE (STANDARD OU SCIENTIFIQUE f(x))
            =================================================================== */}
        <CalculatorKeypad
          mode={mode}
          onDigit={handleDigit}
          onComma={handleComma}
          onOperator={handleOperator}
          onPostfix={handlePostfix}
          onConstant={handleConstant}
          onParen={handleParen}
          onSmartParen={handleSmartParen}
          onFraction={handleFraction}
          onSqrt={handleSqrt}
          onPower={handlePower}
          onFunction={handleFunction}
          onToggleSD={handleToggleSD}
          onBackspace={handleBackspace}
          onClear={handleClear}
          onEquals={handleEquals}
        />
        </>
        )}
        </div>

        {/* Mini-panneau superposé d'historique */}
        {showHistory && (
          <CalculatorHistorySheet
            items={history}
            onSelect={(item) => {
              calcSound.switchTab();
              setDoc(cloneDoc(item.docSnapshot));
              setCommittedResult(null);
              setShowHistory(false);
            }}
            onClearHistory={() => {
              calcSound.clearOrError();
              setHistory([]);
            }}
            onClose={() => setShowHistory(false)}
          />
        )}
      </aside>
    </>,
    portalContainer ?? document.body,
  );
};
