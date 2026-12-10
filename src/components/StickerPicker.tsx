import React, { useState } from 'react';
import {
  Award,
  Crown,
  Flame,
  Hash,
  Layers,
  Sparkles,
  Star,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import type { Translations } from '../i18n';
import {
  type ChatSticker,
  GUESSING_STICKERS,
  NUMBER_STICKERS,
  type StickerCategory,
  type StickerIconKey,
  WINNING_STICKERS,
} from '../utils/stickers';

function StickerIcon({
  iconKey,
  className = 'w-4 h-4',
}: {
  iconKey: StickerIconKey;
  className?: string;
}) {
  switch (iconKey) {
    case 'trophy':
      return <Trophy className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'star':
      return <Star className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'target':
      return <Target className={className} />;
    case 'board':
      return <Layers className={className} />;
    default:
      return <Hash className={className} />;
  }
}

export function StickerMessageCard({ sticker }: { sticker: ChatSticker }) {
  if (sticker.category === 'numbers') {
    return (
      <div
        className={`relative mt-1 inline-flex flex-col items-center justify-center w-16 h-16 rounded-2xl border-2 shadow-md select-none overflow-hidden ring-1 ring-inset ring-white/25 ${sticker.badgeClass}`}
        aria-label={sticker.label}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white/20"
        />
        <span className="text-[9px] font-bold uppercase tracking-widest opacity-85 leading-none">
          NO.
        </span>
        <span className="text-3xl sm:text-4xl font-extrabold font-mono-tabular leading-none mt-0.5 drop-shadow-xs">
          {sticker.label}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative mt-1 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border-2 shadow-md select-none overflow-hidden ring-1 ring-inset ring-white/25 ${sticker.badgeClass}`}
      aria-label={sticker.label}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-3 w-12 h-12 rounded-full bg-white/15"
      />
      <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0 shadow-xs">
        <StickerIcon iconKey={sticker.iconKey} className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>
      <div className="relative z-10 leading-tight">
        <div className="text-xs sm:text-sm font-extrabold tracking-wide uppercase drop-shadow-xs">
          {sticker.label}
        </div>
        {sticker.subLabel && (
          <div className="text-[10px] font-bold opacity-90 uppercase tracking-wider mt-0.5">
            {sticker.subLabel}
          </div>
        )}
      </div>
    </div>
  );
}

interface StickerPickerProps {
  isOpen: boolean;
  disabled: boolean;
  cooldownLeft: number;
  t: Translations;
  onSelectSticker: (sticker: ChatSticker) => void;
  onClose: () => void;
}

export function StickerPicker({
  isOpen,
  disabled,
  cooldownLeft,
  t,
  onSelectSticker,
  onClose,
}: StickerPickerProps) {
  const [activeCat, setActiveCat] = useState<StickerCategory>('numbers');

  if (!isOpen) return null;

  const categories: { id: StickerCategory; label: string }[] = [
    { id: 'numbers', label: t.stickerCatNumbers },
    { id: 'winning', label: t.stickerCatWinning },
    { id: 'guessing', label: t.stickerCatGuessing },
  ];

  const items =
    activeCat === 'numbers'
      ? NUMBER_STICKERS
      : activeCat === 'winning'
      ? WINNING_STICKERS
      : GUESSING_STICKERS;

  return (
    <div
      className="mb-1.5 rounded-2xl border border-slate-200 bg-white shadow-lg p-2.5 sm:p-3 space-y-2.5"
      role="region"
      aria-label={t.stickerTrayTitle}
    >
      {/* Header Row: Category Tabs + Close */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-0.5 rounded-xl bg-slate-100 border border-slate-200 overflow-x-auto">
          {categories.map((cat) => {
            const active = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCat(cat.id)}
                className={`min-h-[32px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-indigo-700 to-teal-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeStickersLabel}
          className="min-h-[34px] min-w-[34px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 flex items-center justify-center shrink-0 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Sticker Grid */}
      {activeCat === 'numbers' ? (
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 sm:gap-2">
          {items.map((st) => (
            <button
              key={st.id}
              type="button"
              disabled={disabled || cooldownLeft > 0}
              onClick={() => onSelectSticker(st)}
              className={`min-h-[46px] rounded-xl border-2 flex items-center justify-center text-lg sm:text-xl font-extrabold font-mono-tabular shadow-xs hover:scale-[1.04] active:scale-[0.96] disabled:opacity-50 transition-transform cursor-pointer ${st.badgeClass}`}
              aria-label={`${t.stickersBtn}: ${st.label}`}
            >
              {st.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
          {items.map((st) => (
            <button
              key={st.id}
              type="button"
              disabled={disabled || cooldownLeft > 0}
              onClick={() => onSelectSticker(st)}
              className={`min-h-[48px] px-3 py-2 rounded-xl border-2 flex items-center gap-2 text-left shadow-xs hover:scale-[1.02] active:scale-[0.97] disabled:opacity-50 transition-transform cursor-pointer ${st.badgeClass}`}
            >
              <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
                <StickerIcon iconKey={st.iconKey} className="w-4 h-4" />
              </div>
              <div className="min-w-0 leading-tight">
                <div className="text-[11px] sm:text-xs font-extrabold tracking-wide uppercase truncate">
                  {st.label}
                </div>
                {st.subLabel && (
                  <div className="text-[10px] font-medium opacity-90 truncate">{st.subLabel}</div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Subtle Tap Hint */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 px-0.5">
        <span>{t.stickerTapHint}</span>
        {cooldownLeft > 0 && (
          <span className="font-mono-tabular font-semibold text-amber-700">
            {cooldownLeft}s
          </span>
        )}
      </div>
    </div>
  );
}
