/**
 * La peluche de KONAN qui SUIT LE CURSEUR des yeux (fondateur, 2026-12-14 : « quand l'utilisateur bouge son
 * curseur, Konan tourne la tête pour regarder dans sa direction »).
 *
 * La peluche est une photo : on donne l'illusion du regard avec trois couches de la même image.
 *   1. le corps, légèrement pivoté en 3D vers le curseur ;
 *   2. la tête (découpée en ellipse), décalée un peu plus loin dans la direction du curseur ;
 *   3. les deux yeux (découpés en cercles), décalés encore un peu plus : les pupilles « regardent ».
 * Sans souris (téléphone), il suit le doigt quand on touche l'écran et, sinon, regarde autour de lui.
 * Une seule boucle requestAnimationFrame, active seulement quand la peluche est à l'écran.
 */
import React, { useEffect, useRef, useState } from 'react';

/** Repères sur l'image 360 × 360 (fraction de la largeur). */
const HEAD = { cx: 0.5, cy: 0.37, rx: 0.36, ry: 0.27 };
const EYES = [{ cx: 0.404, cy: 0.394 }, { cx: 0.592, cy: 0.394 }];
const EYE_R = 0.046;

const SRC = { open: '/konan-plush/anim/repos.webp', blink: '/konan-plush/anim/cligne.webp' };

/** Masque à bords doux (aucune couture visible quand la tête ou les yeux bougent). */
const softMask = (gradient: string): React.CSSProperties => ({
  maskImage: gradient,
  WebkitMaskImage: gradient,
  maskRepeat: 'no-repeat',
  WebkitMaskRepeat: 'no-repeat',
});

/**
 * `still` : immobile, ne suit ni le doigt ni le curseur, cligne seulement des yeux. Fondateur 2026-12-21, pour
 * l'accueil : « pourquoi il va suivre le curseur ? Il n'a qu'à rester statique ».
 */
export const LookingPlush: React.FC<{ size: number; className?: string; debug?: boolean; still?: boolean }> = ({ size, className = '', debug = false, still = false }) => {
  const boxRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLImageElement>(null);
  const eyeRefs = [useRef<HTMLImageElement>(null), useRef<HTMLImageElement>(null)];
  const [blink, setBlink] = useState(false);

  // Clignement de temps en temps
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      t = setTimeout(() => {
        setBlink(true);
        t = setTimeout(() => { setBlink(false); next(); }, 140);
      }, 2600 + Math.random() * 3400);
    };
    next();
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    // Animations réduites (réglage du téléphone) : la peluche reste immobile
    if (!box || debug || still || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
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
      target.y = Math.max(-1, Math.min(1, (clientY - (r.top + r.height * 0.38)) / reach));
      lastPointer = performance.now();
    };
    const onMove = (e: PointerEvent) => aim(e.clientX, e.clientY);

    const frame = (now: number) => {
      raf = 0;
      // Plus de curseur depuis 2,5 s : il regarde autour de lui, calmement
      if (now - lastPointer > 2500 && now > wanderAt) {
        target.x = (Math.random() * 2 - 1) * 0.6;
        target.y = (Math.random() * 2 - 1) * 0.35;
        wanderAt = now + 1800 + Math.random() * 2200;
      }
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      const { x, y } = cur;
      if (bodyRef.current) bodyRef.current.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 10}deg) translate3d(${x * size * 0.015}px, ${y * size * 0.01}px, 0)`;
      if (headRef.current) headRef.current.style.transform = `translate3d(${x * size * 0.03}px, ${y * size * 0.022}px, 0) rotate(${x * 3}deg)`;
      for (const ref of eyeRefs) {
        if (ref.current) ref.current.style.transform = `translate3d(${x * size * 0.048}px, ${y * size * 0.036}px, 0)`;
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
  }, [size, debug, still]);

  const src = blink ? SRC.blink : SRC.open;
  const img: React.CSSProperties = { position: 'absolute', inset: 0, width: size, height: size, userSelect: 'none', pointerEvents: 'none' };
  const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

  return (
    <div ref={boxRef} className={className} aria-hidden="true" style={{ position: 'relative', width: size, height: size, perspective: size * 3 }}>
      {/* Ombre au sol */}
      <div style={{ position: 'absolute', left: '18%', right: '18%', bottom: '1%', height: '7%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(15,23,42,.28), rgba(15,23,42,0))' }} />
      <div ref={bodyRef} style={{ position: 'absolute', inset: 0, transformStyle: 'preserve-3d', willChange: 'transform' }}>
        <img src={src} alt="" draggable={false} style={img} />
        <img
          ref={headRef}
          src={src}
          alt=""
          draggable={false}
          style={{ ...img, ...softMask(`radial-gradient(${pct(HEAD.rx)} ${pct(HEAD.ry)} at ${pct(HEAD.cx)} ${pct(HEAD.cy)}, #000 72%, transparent 100%)`), willChange: 'transform' }}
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
        {debug && (
          <svg width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
            <ellipse cx={HEAD.cx * size} cy={HEAD.cy * size} rx={HEAD.rx * size} ry={HEAD.ry * size} fill="none" stroke="red" />
            {EYES.map((e, i) => <circle key={i} cx={e.cx * size} cy={e.cy * size} r={EYE_R * size} fill="none" stroke="lime" />)}
          </svg>
        )}
      </div>
    </div>
  );
};

export default LookingPlush;
