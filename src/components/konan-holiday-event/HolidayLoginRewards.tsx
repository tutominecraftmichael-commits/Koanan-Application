import React, { useState } from 'react';
import { raceSfx, unlockRaceAudio } from '../../lib/sound/raceSounds';
import { formatKonanCoins, type HolidayView } from './eventConfig';
import { CoinBurst, CoinIcon, GiftBox } from './HolidayDecor';
import { holidayErrorText, type HolidayApi } from './eventState';
import type { NoticeTone } from '../../lib/notice';

/**
 * Cadeau du jour (J1 → J7) : un paquet à ouvrir par jour calendaire, montants croissants, jamais de pénalité
 * si un jour est manqué ; après le 7e, le cycle recommence.
 */
export const HolidayLoginRewards: React.FC<{ view: HolidayView; api: HolidayApi; onToast?: (m: string, tone?: NoticeTone) => void }> = ({ view, api, onToast }) => {
  const [opening, setOpening] = useState(false);
  const [burst, setBurst] = useState<number | null>(null);
  const { count, claimedToday, rewards } = view.login;
  const openedInCycle = claimedToday ? ((count - 1) % rewards.length) + 1 : count % rewards.length;
  const todayIndex = claimedToday ? openedInCycle - 1 : openedInCycle;

  const open = async () => {
    if (opening || claimedToday) return;
    unlockRaceAudio();
    setOpening(true);
    raceSfx.whoosh();
    const r = await api.claimLogin();
    if (r.ok && r.coinsAwarded) {
      raceSfx.found();
      setTimeout(() => raceSfx.coin(), 250);
      setBurst(r.coinsAwarded);
      setTimeout(() => setBurst(null), 1500);
    } else if (!r.ok) {
      onToast?.(holidayErrorText(r.error || ''), 'info');
    }
    setTimeout(() => setOpening(false), 700);
  };

  return (
    <section className="relative rounded-3xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
      <div className="flex items-center justify-between gap-2">
        <h3 className="m-0 text-[17px] font-black text-slate-900 dark:text-white">Cadeau du jour</h3>
        <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Jour {Math.min(todayIndex + 1, rewards.length)}/{rewards.length}</span>
      </div>
      <p className="m-0 mt-0.5 text-[13px] text-slate-600 dark:text-slate-300">Un paquet par jour. Un jour manqué ne fait rien perdre.</p>

      <div className="mt-3 grid grid-cols-7 gap-1">
        {rewards.map((coins, i) => {
          const done = i < openedInCycle;
          const isToday = i === todayIndex && !claimedToday;
          return (
            <div key={i} className={`flex flex-col items-center gap-1 rounded-xl py-1.5 ${isToday ? 'bg-amber-100 ring-2 ring-amber-400 dark:bg-amber-400/15' : ''}`}>
              <span className={isToday && !opening ? 'khe-glow inline-block' : 'inline-block'}>
                <GiftBox size={i === 6 ? 34 : 28} muted={done} opening={isToday && opening} box={i === 6 ? '#DC2626' : '#2563EB'} />
              </span>
              <span className={`text-[10px] font-black tabular-nums ${done ? 'text-slate-400 line-through' : 'text-slate-700 dark:text-slate-200'}`}>{coins}</span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={open}
        disabled={claimedToday || opening}
        className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-400 py-3 text-[15px] font-black uppercase tracking-wide text-slate-950 shadow-[0_4px_0_#B45309] active:translate-y-1 active:shadow-none disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none dark:disabled:bg-white/10 dark:disabled:text-slate-400 cursor-pointer disabled:cursor-default"
      >
        {claimedToday ? 'Reviens demain' : <>Ouvrir · <CoinIcon size={18} /> {formatKonanCoins(rewards[todayIndex] || 0)}</>}
      </button>
      {burst !== null && <CoinBurst amount={burst} />}
    </section>
  );
};
