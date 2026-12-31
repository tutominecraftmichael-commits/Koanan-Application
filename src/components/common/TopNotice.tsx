import React, { useRef, useSyncExternalStore } from 'react';
import { closeNotice, getNotice, subscribeNotice, type Notice } from '../../lib/notice';

const NoticeCard: React.FC<{ notice: Notice }> = ({ notice }) => {
  const card = useRef<HTMLButtonElement>(null);
  const startY = useRef<number | null>(null);

  // La carte suit le doigt vers le haut ; lâchée assez haut, elle s'en va, sinon elle reprend sa place
  const drag = (y: number) => {
    if (startY.current === null || !card.current) return;
    card.current.style.transition = 'none';
    card.current.style.transform = `translate3d(0, ${Math.min(0, y - startY.current)}px, 0)`;
  };
  const drop = (y: number | null) => {
    const moved = startY.current === null || y === null ? 0 : y - startY.current;
    startY.current = null;
    if (card.current) card.current.style.transition = '';
    if (moved < -20) closeNotice();
    else if (card.current) card.current.style.transform = '';
  };

  return (
    <button
      ref={card}
      type="button"
      onClick={closeNotice}
      onPointerDown={(e) => { startY.current = e.clientY; }}
      onPointerMove={(e) => drag(e.clientY)}
      onPointerUp={(e) => drop(e.clientY)}
      onPointerCancel={() => drop(null)}
      onPointerLeave={() => drop(null)}
      style={{ touchAction: 'none' }}
      className={`k-notice ${notice.leaving ? 'k-notice-out' : ''} pointer-events-auto flex max-w-md cursor-pointer select-none items-center gap-3 rounded-[20px] border border-slate-200 k-keep-white bg-white py-2.5 pl-2.5 pr-4 text-left dark:border-white/10 dark:bg-[#1A2A4D]`}
    >
      <span className={`k-pop flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${notice.tone === 'info' ? 'bg-[#2563EB]' : 'bg-[#16A34A]'}`} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#FFFFFF" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
          {notice.tone === 'info'
            ? <path d="M12 11v6M12 6.8v.1" />
            : <path className="k-notice-check" pathLength={1} d="M5 12.8l4.6 4.6L19.2 7.6" />}
        </svg>
      </span>
      <span className="min-w-0 break-words text-[15px] font-semibold leading-snug text-slate-900 dark:text-white">{notice.text}</span>
    </button>
  );
};

/**
 * Notification du haut de l'écran : elle descend doucement, reste le temps de la lecture, puis remonte.
 * Un toucher ou un glissement vers le haut la renvoie tout de suite. Montée une seule fois, dans App.
 * Pour en envoyer une : showNotice() (src/lib/notice.ts).
 */
export const TopNotice: React.FC = () => {
  const notice = useSyncExternalStore(subscribeNotice, getNotice, getNotice);
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[10010] flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))]"
      role="status"
      aria-live="polite"
    >
      {notice && <NoticeCard key={notice.id} notice={notice} />}
    </div>
  );
};
