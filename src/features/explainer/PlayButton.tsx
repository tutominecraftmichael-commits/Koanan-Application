/**
 * Bouton « Lire » des cours animés : le bouton bleu de l'appli, avec un triangle de lecture.
 * Fondateur, 2026-12-30 : plus de rouge ni de petit badge vidéo (« ça fait YouTube »), et « Lire » à la place de « Jouer ».
 */
/** Le triangle de lecture, seul (il prend la couleur du texte). */
export function PlayTriangle({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={`shrink-0 ${className}`} aria-hidden="true">
      <path d="M7.2 4.6v14.8c0 1 1.1 1.6 2 1.1l11.6-7.4a1.3 1.3 0 0 0 0-2.2L9.2 3.5c-.9-.5-2 .1-2 1.1z" fill="currentColor" />
    </svg>
  );
}

export function PlayButton({
  onClick,
  className = '',
}: {
  onClick: () => void;
  className?: string;
}) {
  return (
    <button type="button" onClick={onClick} className={`k-btn ${className}`}>
      <PlayTriangle size={20} />
      <span>Lire</span>
    </button>
  );
}
