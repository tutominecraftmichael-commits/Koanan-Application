import React, { useState } from 'react';
import { Flame, Image as ImageIcon, Play } from 'lucide-react';
import { getWidgetAsset } from './widgetAssets';
import { WIDGET_STATE_DEFS } from './widgetEngine';
import type { WidgetSnapshot } from './widgetTypes';

export interface KonanWidgetCardProps {
  widget: WidgetSnapshot['currentWidget'];
  streakDays?: number;
  progressPercent?: number;
  caption?: string;
  onAction?: (deepLink: string) => void;
  className?: string;
}

/**
 * Rendu plat 2D (sobre, mat, lisible) d'un widget KONAN & KONÉ :
 * - format carré (2×2)
 * - format large (4×2)
 * Charge exclusivement les PNG depuis `public/widgets/`, avec fallback sobre si un fichier manque encore.
 */
export const KonanWidgetCard: React.FC<KonanWidgetCardProps> = ({
  widget,
  streakDays = 6,
  progressPercent,
  caption,
  onAction,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const def = WIDGET_STATE_DEFS[widget.stateKey];
  const asset = getWidgetAsset(widget.imageKey);

  const handleClick = () => {
    if (onAction) onAction(widget.deepLink);
  };

  if (widget.format === 'wide_4x2') {
    const isDuoHappy = widget.stateKey === 'duo_happy';
    const showProgress = Boolean(def.showProgressBar && typeof progressPercent === 'number');
    const clampedProgress = Math.max(0, Math.min(100, Math.round(progressPercent ?? 0)));

    return (
      <div className={`w-full ${className}`}>
        <div
          role={onAction ? 'button' : undefined}
          tabIndex={onAction ? 0 : undefined}
          onClick={onAction ? handleClick : undefined}
          onKeyDown={onAction ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } } : undefined}
          style={{ backgroundColor: def.surfaceBg, borderColor: def.borderColor }}
          className={`relative w-full rounded-3xl border px-3.5 py-3 sm:px-4 sm:py-3.5 flex items-center gap-3 sm:gap-4 text-left transition-colors ${onAction ? 'cursor-pointer hover:brightness-105 active:scale-[0.99]' : ''}`}
        >
          {/* Mascotte(s) à gauche */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 flex items-center justify-center rounded-2xl overflow-hidden">
            {!imgFailed ? (
              <img
                src={asset.src}
                alt={asset.alt}
                onError={() => setImgFailed(true)}
                className="w-full h-full object-contain select-none"
                draggable={false}
              />
            ) : (
              <div
                style={{ backgroundColor: asset.fallbackBg }}
                className="w-full h-full rounded-2xl border border-white/15 flex flex-col items-center justify-center px-1.5 text-center"
              >
                <ImageIcon className="w-5 h-5 text-white/70 mb-1" />
                <span className="text-[10px] font-bold text-white leading-tight">{asset.badgeLabel}</span>
                <span className="text-[8.5px] text-white/60 truncate max-w-full mt-0.5">{asset.imageKey}</span>
              </div>
            )}
          </div>

          {/* Textes au centre */}
          <div className="min-w-0 flex-1 space-y-0.5">
            {widget.kicker && (
              <p
                style={{ color: def.accentColor === '#EF4444' ? '#FDBA74' : '#93C5FD' }}
                className="m-0 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] truncate"
              >
                {widget.kicker}
              </p>
            )}
            <p className="m-0 text-[15px] sm:text-[17px] font-extrabold text-white leading-snug break-words">
              {widget.title}
            </p>
            {widget.subtitle && (
              <p className="m-0 text-[12px] sm:text-[13px] text-slate-200/85 leading-snug truncate">
                {widget.subtitle}
              </p>
            )}
            {showProgress && (
              <div className="pt-1.5">
                <div className="h-1.5 w-full max-w-[180px] rounded-full bg-white/15 overflow-hidden">
                  <div
                    style={{ width: `${clampedProgress}%`, backgroundColor: def.accentColor }}
                    className="h-full rounded-full transition-all"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Droite : badge série (duo_happy) OU bouton pilule */}
          {isDuoHappy ? (
            <div className="shrink-0 flex items-center gap-1.5 rounded-2xl bg-white/10 border border-white/15 px-3 py-2 text-white">
              <Flame className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="text-[16px] font-extrabold tabular-nums">{streakDays} j</span>
            </div>
          ) : widget.ctaLabel ? (
            <button
              type="button"
              onClick={(e) => {
                if (onAction) {
                  e.stopPropagation();
                  handleClick();
                }
              }}
              style={{ backgroundColor: def.ctaBg || '#2563EB', color: def.ctaText || '#FFFFFF' }}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12.5px] sm:text-[13px] font-extrabold transition-opacity hover:opacity-90 cursor-pointer"
            >
              {widget.stateKey === 'duo_resume' && <Play className="w-3 h-3 fill-current" />}
              <span>{widget.ctaLabel}</span>
            </button>
          ) : null}
        </div>
        {caption && (
          <p className="m-0 mt-1.5 text-center text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
            {caption}
          </p>
        )}
      </div>
    );
  }

  // --- Format carré (2×2) ---
  const topText = Boolean(def.topTextLayout);
  const longTitle = widget.title.length > 26;

  return (
    <div className={`w-full ${className}`}>
      <div
        role={onAction ? 'button' : undefined}
        tabIndex={onAction ? 0 : undefined}
        onClick={onAction ? handleClick : undefined}
        onKeyDown={onAction ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } } : undefined}
        style={{ backgroundColor: def.surfaceBg, borderColor: def.borderColor }}
        className={`relative aspect-square w-full rounded-3xl border p-3 sm:p-3.5 flex flex-col justify-between overflow-hidden text-center transition-colors ${onAction ? 'cursor-pointer hover:brightness-105 active:scale-[0.99]' : ''}`}
      >
        {/* Badge série discret en haut à droite */}
        {def.showStreakBadge && (
          <div className="absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-black/25 border border-white/15 px-2 py-0.5 text-[11px] font-extrabold text-white tabular-nums">
            <Flame className="w-3 h-3 text-amber-300" />
            <span>{streakDays} j</span>
          </div>
        )}

        {/* Texte en haut pour les alertes dramatiques (nuit / flammes) */}
        {topText && (
          <p className="m-0 z-10 text-[10.5px] sm:text-[11.5px] font-extrabold uppercase leading-tight tracking-tight text-white px-0.5">
            {widget.title}
          </p>
        )}

        {/* Zone mascotte (grande place) */}
        <div className="flex-1 min-h-0 flex items-center justify-center py-1">
          {!imgFailed ? (
            <img
              src={asset.src}
              alt={asset.alt}
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain select-none"
              draggable={false}
            />
          ) : (
            <div
              style={{ backgroundColor: asset.fallbackBg }}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border border-white/15 flex flex-col items-center justify-center px-2"
            >
              <ImageIcon className="w-5 h-5 text-white/70 mb-1" />
              <span className="text-[11px] font-bold text-white leading-tight">{asset.badgeLabel}</span>
              <span className="text-[8.5px] text-white/60 truncate max-w-full mt-0.5">{asset.imageKey}</span>
            </div>
          )}
        </div>

        {/* Texte en bas (hors layout texte en haut) */}
        {!topText && (
          <div className="z-10 space-y-0.5">
            <p className={`m-0 font-extrabold text-white leading-tight ${longTitle ? 'text-[12px] sm:text-[13px]' : 'text-[15px] sm:text-[17px]'}`}>
              {widget.title}
            </p>
            {widget.subtitle && (
              <p className="m-0 text-[11px] text-slate-200/80 leading-tight">{widget.subtitle}</p>
            )}
          </div>
        )}
      </div>
      {caption && (
        <p className="m-0 mt-1.5 text-center text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
          {caption}
        </p>
      )}
    </div>
  );
};
