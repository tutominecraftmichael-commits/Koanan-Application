/**
 * KONÉ en Père Noël, en haut de l'accueil pendant les Fêtes (fondateur, 2026-12-21 : la photo « exactement
 * comme ça », nouvelle version de KONÉ, les deux bras baissés).
 * IMMOBILE (fondateur 2026-12-21 : « pourquoi il va suivre le curseur ? Il n'a qu'à rester statique ») : il ne
 * suit plus le doigt ni le curseur, ne respire pas ; il cligne seulement des yeux de temps en temps.
 *   - bas.webp : KONÉ bras baissés ; bas_cligne.webp : la même, yeux fermés (public/kone-noel/).
 */
import React, { useEffect, useState } from 'react';

const DIR = '/kone-noel/';

export const SantaKone: React.FC<{ size: number; className?: string }> = ({ size, className = '' }) => {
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

  const img: React.CSSProperties = { position: 'absolute', inset: 0, width: size, height: size, maxWidth: 'none', userSelect: 'none', pointerEvents: 'none' };
  return (
    <div className={className} aria-hidden="true" style={{ position: 'relative', width: size, height: size }}>
      <div style={{ position: 'absolute', left: '24%', right: '22%', bottom: '0.5%', height: '6%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(15,23,42,.32), rgba(15,23,42,0))' }} />
      <img src={`${DIR}${blink ? 'bas_cligne' : 'bas'}.webp`} alt="" draggable={false} style={img} />
      {/* Image chargée d'avance : le clignement ne « saute » pas au premier coup */}
      <img src={`${DIR}bas_cligne.webp`} alt="" style={{ display: 'none' }} />
    </div>
  );
};

export default SantaKone;
