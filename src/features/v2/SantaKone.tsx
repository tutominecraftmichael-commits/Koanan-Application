/**
 * KONÉ en Père Noël, en haut de l'accueil pendant les Fêtes (fondateur, 2026-12-21 : la photo « exactement
 * comme ça », nouvelle version de KONÉ, il ne respire pas, mais il bouge : il fait coucou).
 *
 * La photo du fondateur est découpée en calques (public/kone-noel/, tous dans le même cadre carré) :
 *   - base.webp : KONÉ sans son bras levé (cligne.webp : la même, yeux fermés) ;
 *   - arm.webp  : le bras levé seul, qui pivote autour de l'épaule → le « coucou » ;
 *   - full.webp : la photo entière, immobile (réglage « moins d'animations » du téléphone).
 * Comme la peluche de l'accueil habituelle, il suit le doigt (ou le curseur) des yeux et cligne de temps en
 * temps. Il fait coucou à l'arrivée, puis de temps en temps, et quand on le touche. Aucune respiration.
 */
import React, { useEffect, useRef, useState } from 'react';

const DIR = '/kone-noel/';
/** Repères dans le cadre carré (fraction du côté), calculés au découpage de la photo. */
const HEAD = { cx: 0.5146, cy: 0.3788, rx: 0.2, ry: 0.16 };
const EYES = [{ cx: 0.4438, cy: 0.3569 }, { cx: 0.5853, cy: 0.3569 }];
const EYE_R = 0.055;
const PIVOT = { x: 0.2596, y: 0.5765 };

const softMask = (gradient: string): React.CSSProperties => ({
  maskImage: gradient,
  WebkitMaskImage: gradient,
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
});

export const SantaKone: React.FC<{ size: number; className?: string }> = ({ size, className = '' }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLImageElement>(null);
  const eyeRefs = [useRef<HTMLImageElement>(null), useRef<HTMLImageElement>(null)];
  const [blink, setBlink] = useState(false);
  const [wave, setWave] = useState(0); // change de valeur = un nouveau coucou
  const [still] = useState(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));

  // Clignement de temps en temps
  useEffect(() => {
    if (still) return;
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        setBlink(true);
        t = setTimeout(() => { setBlink(false); next(); }, 150);
      }, 2800 + Math.random() * 3600);
    };
    next();
    return () => clearTimeout(t);
  }, [still]);

  // Coucou à l'arrivée, puis toutes les 7 à 11 secondes
  useEffect(() => {
    if (still) return;
    let t = setTimeout(function again() {
      setWave((w) => w + 1);
      t = setTimeout(again, 7000 + Math.random() * 4000);
    }, 600);
    return () => clearTimeout(t);
  }, [still]);

  // Le regard suit le doigt ou le curseur (même principe que LookingPlush)
  useEffect(() => {
    const box = boxRef.current;
    if (!box || still) return;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let lastPointer = 0;
    let wanderAt = 0;
    let raf = 0;
    let visible = false;
    const aim = (clientX: number, clientY: number) => {
      const r = box.getBoundingClientRect();
      const reach = Math.max(260, window.innerWidth * 0.32);
      target.x = Math.max(-1, Math.min(1, (clientX - (r.left + r.width / 2)) / reach));
      target.y = Math.max(-1, Math.min(1, (clientY - (r.top + r.height * 0.36)) / reach));
      lastPointer = performance.now();
    };
    const onMove = (e: PointerEvent) => aim(e.clientX, e.clientY);
    const frame = (now: number) => {
      raf = 0;
      if (now - lastPointer > 2500 && now > wanderAt) {
        target.x = (Math.random() * 2 - 1) * 0.6;
        target.y = (Math.random() * 2 - 1) * 0.35;
        wanderAt = now + 1800 + Math.random() * 2200;
      }
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      const { x, y } = cur;
      if (bodyRef.current) bodyRef.current.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 7}deg)`;
      if (headRef.current) headRef.current.style.transform = `translate3d(${x * size * 0.022}px, ${y * size * 0.016}px, 0)`;
      for (const ref of eyeRefs) {
        if (ref.current) ref.current.style.transform = `translate3d(${x * size * 0.036}px, ${y * size * 0.028}px, 0)`;
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(box);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, still]);

  const img: React.CSSProperties = { position: 'absolute', inset: 0, width: size, height: size, maxWidth: 'none', userSelect: 'none', pointerEvents: 'none' };
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
  const shadow = (
    <div style={{ position: 'absolute', left: '24%', right: '22%', bottom: '0.5%', height: '6%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(15,23,42,.32), rgba(15,23,42,0))' }} />
  );

  if (still) {
    return (
      <div className={className} aria-hidden="true" style={{ position: 'relative', width: size, height: size }}>
        {shadow}
        <img src={`${DIR}full.webp`} alt="" draggable={false} style={img} />
      </div>
    );
  }

  const src = `${DIR}${blink ? 'cligne' : 'base'}.webp`;
  return (
    <div
      ref={boxRef}
      className={className}
      aria-hidden="true"
      onPointerDown={() => setWave((w) => w + 1)}
      style={{ position: 'relative', width: size, height: size, perspective: size * 3, WebkitTapHighlightColor: 'transparent' }}
    >
      {shadow}
      <div ref={bodyRef} style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', willChange: 'transform' }}>
        <img src={src} alt="" draggable={false} style={img} />
        <img
          ref={headRef}
          src={src}
          alt=""
          draggable={false}
          style={{ ...img, ...softMask(`radial-gradient(${pct(HEAD.rx)} ${pct(HEAD.ry)} at ${pct(HEAD.cx)} ${pct(HEAD.cy)}, #000 70%, transparent 100%)`), willChange: 'transform' }}
        />
        {EYES.map((e, i) => (
          <img
            key={i}
            ref={eyeRefs[i]}
            src={src}
            alt=""
            draggable={false}
            style={{ ...img, ...softMask(`radial-gradient(circle ${(EYE_R * size).toFixed(1)}px at ${pct(e.cx)} ${pct(e.cy)}, #000 62%, transparent 100%)`), willChange: 'transform', display: blink ? 'none' : undefined }}
          />
        ))}
        {/* Le bras levé : il pivote autour de l'épaule (key = nouveau coucou, l'animation repart de zéro) */}
        <img
          key={wave}
          src={`${DIR}arm.webp`}
          alt=""
          draggable={false}
          className={wave ? 'kone-noel-wave' : undefined}
          style={{ ...img, transformOrigin: `${pct(PIVOT.x)} ${pct(PIVOT.y)}` }}
        />
      </div>
      {/* Images chargées d'avance : le clignement ne « saute » pas au premier coup */}
      <img src={`${DIR}cligne.webp`} alt="" style={{ display: 'none' }} />
    </div>
  );
};

export default SantaKone;
