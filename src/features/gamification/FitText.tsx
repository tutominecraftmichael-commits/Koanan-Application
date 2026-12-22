/**
 * Texte qui rentre EN ENTIER dans sa place (fondateur 2026-12-22, ligue : « il faut pas mettre les 3 points…
 * s'il faut rendre ça petit, rendez ça petit, mais il faut que tout rentre »).
 * Le texte reste sur une ligne et sa taille baisse jusqu'à ce qu'il rentre (pas plus petit que `min` px) ;
 * s'il est encore trop long à la plus petite taille, il passe à la ligne au lieu d'être coupé.
 * Se recalcule si la place change (rotation du téléphone, fenêtre).
 */
import React, { useLayoutEffect, useRef, useState } from 'react';

export const FitText: React.FC<{
  text: string;
  /** Taille normale, en px. */
  max: number;
  /** Taille minimale, en px. */
  min?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ text, max, min = 10.5, className = '', style }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState<{ size: number; wrap: boolean }>({ size: max, wrap: false });

  useLayoutEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    const measure = () => {
      const room = box.clientWidth;
      if (!room) return;
      // Largeur du texte à la taille normale, sur une ligne : la largeur varie proportionnellement à la taille.
      // Les styles posés par React sont remis tels quels après la mesure.
      const prevSize = el.style.fontSize;
      const prevWrap = el.style.whiteSpace;
      el.style.whiteSpace = 'nowrap';
      el.style.fontSize = `${max}px`;
      const width = el.scrollWidth;
      let size = max;
      if (width > room) size = Math.max(min, Math.floor((max * room / width) * 2) / 2);
      el.style.fontSize = `${size}px`;
      const wrap = el.scrollWidth > room + 0.5;
      el.style.whiteSpace = prevWrap;
      el.style.fontSize = prevSize;
      setFit((f) => (f.size === size && f.wrap === wrap ? f : { size, wrap }));
    };
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(box);
    // La police de l'appli arrive parfois après : on remesure une fois chargée
    let alive = true;
    void document.fonts?.ready.then(() => { if (alive) measure(); });
    return () => { alive = false; ro?.disconnect(); };
  }, [text, max, min]);

  return (
    <span
      ref={ref}
      className={`block max-w-full leading-tight ${fit.wrap ? '[overflow-wrap:anywhere]' : 'whitespace-nowrap'} ${className}`}
      style={{ ...style, fontSize: fit.size }}
    >
      {text}
    </span>
  );
};
