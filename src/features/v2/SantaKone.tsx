/**
 * KONÉ en Père Noël, en haut de l'accueil pendant les Fêtes (fondateur, 2026-12-21 : la photo « exactement
 * comme ça », nouvelle version de KONÉ, il ne respire pas ; 2e retour : « baisse son bras », qu'il cligne
 * des yeux et regarde là où on bouge / touche).
 *
 * La photo du fondateur est découpée en calques (public/kone-noel/, tous dans le même cadre carré) :
 *   - bas.webp        : KONÉ les deux bras baissés (bas_cligne.webp : la même, yeux fermés).
 *   (L'ancienne pose bras levé avec coucou, refusée par le fondateur, reste dans l'historique git : e36e698.)
 * Comme la peluche de l'accueil habituelle, il suit le doigt (ou le curseur) des yeux et de la tête, et cligne
 * de temps en temps (parfois deux fois de suite). Aucune respiration.
 */
import React, { useEffect, useRef, useState } from 'react';

const DIR = '/kone-noel/';
/** Repères dans le cadre carré (fraction du côté), calculés au découpage de la photo. */
const HEAD = { cx: 0.5146, cy: 0.3788, rx: 0.2, ry: 0.16 };
const EYES = [{ cx: 0.4438, cy: 0.3569 }, { cx: 0.5853, cy: 0.3569 }];
const EYE_R = 0.055;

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
  const [still] = useState(() => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));

  // Clignement bien visible toutes les 2,5 à 5 s, parfois double
  useEffect(() => {
    if (still) return;
    let t: ReturnType<typeof setTimeout>;
    const close = (then: () => void) => {
      setBlink(true);
      t = setTimeout(() => { setBlink(false); then(); }, 190);
    };
    const next = () => {
      t = setTimeout(() => {
        if (Math.random() < 0.25) close(() => { t = setTimeout(() => close(next), 170); });
        else close(next);
      }, 2500 + Math.random() * 2500);
    };
    t = setTimeout(() => close(next), 900);
    return () => clearTimeout(t);
  }, [still]);

  // Le regard suit le doigt ou le curseur, partout sur l'écran (même principe que LookingPlush)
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
      const reach = Math.max(220, window.innerWidth * 0.28);
      target.x = Math.max(-1, Math.min(1, (clientX - (r.left + r.width / 2)) / reach));
      target.y = Math.max(-1, Math.min(1, (clientY - (r.top + r.height * 0.36)) / reach));
      lastPointer = performance.now();
    };
    const onMove = (e: PointerEvent) => aim(e.clientX, e.clientY);
    const onTouch = (e: TouchEvent) => { const p = e.touches[0]; if (p) aim(p.clientX, p.clientY); };
    const frame = (now: number) => {
      raf = 0;
      if (now - lastPointer > 3000 && now > wanderAt) {
        target.x = (Math.random() * 2 - 1) * 0.6;
        target.y = (Math.random() * 2 - 1) * 0.35;
        wanderAt = now + 1800 + Math.random() * 2200;
      }
      cur.x += (target.x - cur.x) * 0.14;
      cur.y += (target.y - cur.y) * 0.14;
      const { x, y } = cur;
      if (bodyRef.current) bodyRef.current.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 7}deg)`;
      if (headRef.current) headRef.current.style.transform = `translate3d(${x * size * 0.024}px, ${y * size * 0.018}px, 0)`;
      for (const ref of eyeRefs) {
        if (ref.current) ref.current.style.transform = `translate3d(${x * size * 0.038}px, ${y * size * 0.03}px, 0)`;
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
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onMove);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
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
        <img src={`${DIR}bas.webp`} alt="" draggable={false} style={img} />
      </div>
    );
  }

  const src = `${DIR}${blink ? 'bas_cligne' : 'bas'}.webp`;
  return (
    <div
      ref={boxRef}
      className={className}
      aria-hidden="true"
      style={{ position: 'relative', width: size, height: size, perspective: size * 3 }}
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
      </div>
      {/* Image chargée d'avance : le clignement ne « saute » pas au premier coup */}
      <img src={`${DIR}bas_cligne.webp`} alt="" style={{ display: 'none' }} />
    </div>
  );
};

export default SantaKone;
