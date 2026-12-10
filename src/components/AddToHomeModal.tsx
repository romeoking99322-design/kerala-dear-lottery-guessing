import React from 'react';
import { MoreVertical, Share, Smartphone, X } from 'lucide-react';
import type { Translations } from '../i18n';
import { BrandLogo } from './BrandLogo';

interface AddToHomeModalProps {
  isOpen: boolean;
  t: Translations;
  onClose: () => void;
}

export function AddToHomeModal({ isOpen, t, onClose }: AddToHomeModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-to-home-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-indigo-700 via-indigo-800 to-teal-700 text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo size="sm" />
            <div className="min-w-0">
              <h2 id="add-to-home-title" className="text-base sm:text-lg font-bold truncate">
                {t.addToHomeTitle}
              </h2>
              <p className="text-xs text-indigo-100 truncate">{t.addToHomeSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto">
          {/* Android Chrome Guide */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-950 font-bold text-sm">
              <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Smartphone className="w-4 h-4" />
              </span>
              <span>{t.androidChromeTitle}</span>
              <MoreVertical className="w-4 h-4 text-emerald-700 ml-auto shrink-0" />
            </div>
            <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal list-inside">
              <li>{t.androidStep1}</li>
              <li>{t.androidStep2}</li>
              <li>{t.androidStep3}</li>
            </ol>
          </div>

          {/* iPhone Safari Guide */}
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2.5">
            <div className="flex items-center gap-2 text-indigo-950 font-bold text-sm">
              <span className="w-7 h-7 rounded-lg bg-indigo-700 text-white flex items-center justify-center shrink-0">
                <Share className="w-4 h-4" />
              </span>
              <span>{t.iphoneSafariTitle}</span>
            </div>
            <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal list-inside">
              <li>{t.iphoneStep1}</li>
              <li>{t.iphoneStep2}</li>
              <li>{t.iphoneStep3}</li>
            </ol>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold cursor-pointer transition-colors"
          >
            {t.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
