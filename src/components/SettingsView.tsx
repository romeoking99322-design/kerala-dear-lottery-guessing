import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Globe,
  User,
  UserCheck,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { Language } from '../types';
import { getAvatarColorClass, getInitials } from '../utils/avatar';
import { isValidNickname, LIMITS, sanitizeNickname } from '../utils/spamFilter';

const LANG_CARDS: { code: Language; nativeName: string; subLabel: string }[] = [
  { code: 'en', nativeName: 'English', subLabel: 'English UI & Rules' },
  { code: 'bn', nativeName: 'বাংলা', subLabel: 'Bengali UI & Rules' },
  { code: 'ml', nativeName: 'മലയാളം', subLabel: 'Malayalam UI & Rules' },
  { code: 'ta', nativeName: 'தமிழ்', subLabel: 'Tamil UI & Rules' },
];

interface SettingsViewProps {
  isOpen: boolean;
  lang: Language;
  nickname: string;
  t: Translations;
  onChangeLang: (lang: Language) => void;
  onSaveNickname: (nickname: string) => void;
  onClose: () => void;
}

export function SettingsView({
  isOpen,
  lang,
  nickname,
  t,
  onChangeLang,
  onSaveNickname,
  onClose,
}: SettingsViewProps) {
  const [nickInput, setNickInput] = useState(nickname);
  const [nickError, setNickError] = useState('');
  const [nickSaved, setNickSaved] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setNickInput(nickname);
      setNickError('');
      setNickSaved(false);
    }
  }, [isOpen, nickname]);

  if (!isOpen) return null;

  const handleNickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeNickname(nickInput);
    if (!isValidNickname(cleaned)) {
      setNickError(t.nicknameError);
      setNickSaved(false);
      return;
    }
    onSaveNickname(cleaned);
    setNickError('');
    setNickSaved(true);
    setTimeout(() => setNickSaved(false), 2000);
  };

  const hasValidNick = isValidNickname(nickInput);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-50 text-slate-900"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-view-title"
    >
      {/* Clean User Settings Top Bar */}
      <header className="shrink-0 h-14 sm:h-16 bg-gradient-to-r from-indigo-700 via-indigo-800 to-teal-700 text-white shadow-sm">
        <div className="max-w-3xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backBtn}</span>
          </button>

          <h2 id="settings-view-title" className="text-sm sm:text-base font-bold truncate">
            {t.userSettingsTitle}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-amber-300 text-amber-950 hover:bg-amber-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.doneBtn}
          </button>
        </div>
      </header>

      {/* Scrollable User Preferences Body */}
      <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 sm:py-8">
        <div className="max-w-3xl mx-auto space-y-5 pb-10">
          <p className="text-sm text-slate-600 px-1">{t.userSettingsSubtitle}</p>

          {/* 1. Nickname Section */}
          <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-full border flex items-center justify-center text-sm font-bold shrink-0 ${
                  hasValidNick
                    ? getAvatarColorClass(nickInput, false)
                    : 'bg-slate-100 text-slate-500 border-slate-200'
                }`}
              >
                {hasValidNick ? getInitials(nickInput) : <User className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-base font-semibold text-slate-900">{t.nicknameModalTitle}</h3>
                <p className="text-xs sm:text-sm text-slate-500">{t.nicknameModalSubtitle}</p>
              </div>
            </div>

            <form onSubmit={handleNickSubmit} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  value={nickInput}
                  onChange={(e) => {
                    setNickInput(e.target.value);
                    if (nickError) setNickError('');
                    if (nickSaved) setNickSaved(false);
                  }}
                  maxLength={LIMITS.NICKNAME_MAX}
                  placeholder={t.nicknamePlaceholder}
                  className="flex-1 min-h-[46px] px-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm sm:text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                />
                <button
                  type="submit"
                  className="min-h-[46px] px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 hover:from-indigo-800 hover:to-teal-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  {nickSaved ? <Check className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                  <span>{nickSaved ? t.doneBtn : t.saveNicknameBtn}</span>
                </button>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className={nickError ? 'text-rose-600 font-medium' : 'text-slate-500'}>
                  {nickError || `${LIMITS.NICKNAME_MIN}–${LIMITS.NICKNAME_MAX}`}
                </span>
                <span className="font-mono-tabular text-slate-400">
                  {nickInput.trim().length}/{LIMITS.NICKNAME_MAX}
                </span>
              </div>
            </form>
          </section>

          {/* 2. Language Switcher Section */}
          <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">{t.languageLabel}</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {LANG_CARDS.map((card) => {
                const active = lang === card.code;
                return (
                  <button
                    key={card.code}
                    type="button"
                    onClick={() => onChangeLang(card.code)}
                    className={`min-h-[56px] px-4 py-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? 'bg-gradient-to-r from-indigo-700 to-teal-700 border-indigo-700 text-white shadow-sm'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold">{card.nativeName}</div>
                      <div className={`text-[11px] ${active ? 'text-indigo-100' : 'text-slate-500'}`}>
                        {card.subLabel}
                      </div>
                    </div>
                    {active && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Guidelines & Disclaimer */}
          <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-3 text-xs sm:text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">{t.communityRulesTitle}</h3>
            <ul className="space-y-1.5">
              <li>1. {t.ruleNoLinks}</li>
              <li>2. {t.ruleRespectful}</li>
              <li>3. {t.ruleEntertainment}</li>
            </ul>
            <div className="pt-3 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
              <strong className="text-slate-700">{t.footerDisclaimerTitle}: </strong>
              {t.footerDisclaimerText}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
