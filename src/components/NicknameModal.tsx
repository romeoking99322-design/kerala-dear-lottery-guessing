import React, { useEffect, useState } from 'react';
import { X, UserCheck } from 'lucide-react';
import type { Translations } from '../i18n';
import { isValidNickname, LIMITS, sanitizeNickname } from '../utils/spamFilter';

interface NicknameModalProps {
  isOpen: boolean;
  currentNickname: string;
  t: Translations;
  onClose: () => void;
  onSave: (nickname: string) => void;
}

export function NicknameModal({
  isOpen,
  currentNickname,
  t,
  onClose,
  onSave,
}: NicknameModalProps) {
  const [value, setValue] = useState(currentNickname);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setValue(currentNickname);
      setError('');
    }
  }, [isOpen, currentNickname]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeNickname(value);
    if (!isValidNickname(cleaned)) {
      setError(t.nicknameError);
      return;
    }
    onSave(cleaned);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nickname-modal-title"
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-6">
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="nickname-modal-title" className="text-lg font-bold text-slate-900">
              {t.nicknameModalTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 leading-relaxed">
              {t.nicknameModalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <input
              type="text"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError('');
              }}
              maxLength={LIMITS.NICKNAME_MAX}
              placeholder={t.nicknamePlaceholder}
              autoFocus
              className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:border-indigo-700"
            />
            <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500">
              <span className={error ? 'text-rose-600 font-medium' : ''}>
                {error || `${LIMITS.NICKNAME_MIN}–${LIMITS.NICKNAME_MAX}`}
              </span>
              <span className="font-mono-tabular">
                {value.trim().length}/{LIMITS.NICKNAME_MAX}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 hover:from-indigo-800 hover:to-teal-800 text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <UserCheck className="w-4 h-4" />
              <span>{t.saveNicknameBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
