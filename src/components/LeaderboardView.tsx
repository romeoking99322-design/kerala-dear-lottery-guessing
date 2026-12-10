import React, { useState } from 'react';
import { Check, Crown, Edit3, Minus, Plus, ShieldCheck, Trash2, Trophy, X } from 'lucide-react';
import type { Translations } from '../i18n';
import type { LeaderboardEntry } from '../types';
import { getAvatarColorClass, getInitials } from '../utils/avatar';
import { isValidNickname, LIMITS, sanitizeNickname } from '../utils/spamFilter';

export type DrawTimeField = 'kerala' | 'dear1pm' | 'dear6pm' | 'dear8pm';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  loading: boolean;
  isAdmin: boolean;
  t: Translations;
  onAddEntry: (payload: {
    nickname: string;
    kerala: boolean;
    dear1pm: boolean;
    dear6pm: boolean;
    dear8pm: boolean;
  }) => Promise<void>;
  onUpdateEntry: (
    entry: LeaderboardEntry,
    patch: Partial<Pick<LeaderboardEntry, 'nickname' | 'kerala' | 'dear1pm' | 'dear6pm' | 'dear8pm'>>,
  ) => Promise<void>;
  onDeleteEntry: (entryId: string) => Promise<void>;
}

export function LeaderboardView({
  entries,
  loading,
  isAdmin,
  t,
  onAddEntry,
  onUpdateEntry,
  onDeleteEntry,
}: LeaderboardViewProps) {
  const [newNick, setNewNick] = useState('');
  const [newChecks, setNewChecks] = useState<Record<DrawTimeField, boolean>>({
    kerala: true,
    dear1pm: false,
    dear6pm: false,
    dear8pm: false,
  });
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingNick, setEditingNick] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  const drawColumns: { key: DrawTimeField; label: string; activeClass: string }[] = [
    {
      key: 'kerala',
      label: t.keralaShort,
      activeClass: 'bg-teal-100 border-teal-300 text-teal-900',
    },
    {
      key: 'dear1pm',
      label: t.dear1pmShort,
      activeClass: 'bg-amber-100 border-amber-300 text-amber-950',
    },
    {
      key: 'dear6pm',
      label: t.dear6pmShort,
      activeClass: 'bg-indigo-100 border-indigo-300 text-indigo-900',
    },
    {
      key: 'dear8pm',
      label: t.dear8pmShort,
      activeClass: 'bg-emerald-100 border-emerald-300 text-emerald-900',
    },
  ];

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const clean = sanitizeNickname(newNick);
    if (!isValidNickname(clean)) {
      setFormError(t.nicknameError);
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      await onAddEntry({
        nickname: clean,
        kerala: newChecks.kerala,
        dear1pm: newChecks.dear1pm,
        dear6pm: newChecks.dear6pm,
        dear8pm: newChecks.dear8pm,
      });
      setNewNick('');
      setNewChecks({ kerala: true, dear1pm: false, dear6pm: false, dear8pm: false });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save entry.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleDraw = async (entry: LeaderboardEntry, field: DrawTimeField) => {
    if (!isAdmin || busyId) return;
    setBusyId(entry.id);
    try {
      await onUpdateEntry(entry, { [field]: !entry[field] });
    } finally {
      setBusyId(null);
    }
  };

  const handleSaveEditNick = async (entry: LeaderboardEntry) => {
    if (!isAdmin || busyId) return;
    const clean = sanitizeNickname(editingNick);
    if (!isValidNickname(clean)) return;
    setBusyId(entry.id);
    try {
      await onUpdateEntry(entry, { nickname: clean });
      setEditingId(null);
      setEditingNick('');
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (entryId: string) => {
    if (!isAdmin || busyId) return;
    setBusyId(entryId);
    try {
      await onDeleteEntry(entryId);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <section aria-label={t.leaderboardTitle} className="space-y-4">
      {/* Leaderboard Banner Header */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-amber-600 to-indigo-800 text-white p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-amber-200" />
            </div>
            <div>
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight">
                {t.leaderboardTitle}
              </h2>
              <p className="text-xs sm:text-sm text-amber-50/95 mt-0.5">{t.leaderboardSubtitle}</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-300 text-amber-950 text-xs font-extrabold shadow-xs self-start sm:self-center whitespace-nowrap">
            <Crown className="w-4 h-4 shrink-0" />
            <span>{t.championBadge}</span>
          </div>
        </div>
      </div>

      {/* Top 3 & Today's Streak Overview Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Crown className="w-4 h-4 text-amber-600 shrink-0" />
            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              {t.top3OverviewTitle}
            </h3>
          </div>
          <span className="text-xs font-bold font-mono-tabular text-amber-900 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-xl whitespace-nowrap">
            {entries.filter((e) => e.score === 4).length} {t.champions4of4CountLabel}
          </span>
        </div>

        {entries.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[0, 1, 2].map((rankIdx) => {
              const topEntry = entries[rankIdx];
              const isFourOfFour = topEntry?.score === 4;
              return (
                <div
                  key={rankIdx}
                  className={`rounded-xl border p-3 flex items-center justify-between gap-2 ${
                    !topEntry
                      ? 'bg-slate-50 border-slate-200 text-slate-400'
                      : isFourOfFour
                      ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                      : rankIdx === 0
                      ? 'bg-indigo-50/70 border-indigo-200 text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-extrabold font-mono-tabular flex items-center justify-center shrink-0 ${
                        isFourOfFour
                          ? 'bg-amber-400 text-amber-950'
                          : rankIdx === 0
                          ? 'bg-indigo-700 text-white'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isFourOfFour ? <Crown className="w-3.5 h-3.5" /> : `#${rankIdx + 1}`}
                    </span>
                    <span className="text-xs sm:text-sm font-bold truncate">
                      {topEntry ? topEntry.nickname : '—'}
                    </span>
                  </div>
                  <span className="text-xs font-extrabold font-mono-tabular shrink-0">
                    {topEntry ? `${topEntry.score}/4` : '0/4'}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed">
          <span className="font-bold text-slate-800">{t.leaderboardHowItWorksTitle}: </span>
          <span>{t.leaderboardHowItWorksBody}</span>
        </div>
      </div>

      {/* Admin-Only Add & Manage Form */}
      {isAdmin && (
        <form
          onSubmit={handleAddSubmit}
          className="bg-amber-50/80 border border-amber-300 rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs"
        >
          <div className="flex items-center gap-2 text-amber-950">
            <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
            <h3 className="text-sm font-bold">{t.addChampionTitle}</h3>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={newNick}
              onChange={(e) => {
                setNewNick(e.target.value);
                if (formError) setFormError('');
              }}
              maxLength={LIMITS.NICKNAME_MAX}
              placeholder={t.championNicknamePlaceholder}
              className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-700"
            />
            <button
              type="submit"
              disabled={submitting}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 hover:opacity-95 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{t.addChampionBtn}</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-amber-900">{t.toggleTimeHint}</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {drawColumns.map((col) => {
                const checked = newChecks[col.key];
                return (
                  <button
                    key={col.key}
                    type="button"
                    onClick={() =>
                      setNewChecks((prev) => ({ ...prev, [col.key]: !prev[col.key] }))
                    }
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      checked
                        ? 'bg-emerald-600 border-emerald-700 text-white shadow-xs'
                        : 'bg-white border-amber-200 text-slate-600 hover:bg-amber-100/50'
                    }`}
                  >
                    {checked ? <Check className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                    <span className="truncate">{col.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {formError && <p className="text-xs font-semibold text-rose-700">{formError}</p>}
        </form>
      )}

      {/* Leaderboard List */}
      {loading ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-500">
          {t.loadingMessages}
        </div>
      ) : entries.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-1.5">
          <Trophy className="w-8 h-8 text-amber-500 mx-auto" />
          <p className="text-sm font-bold text-slate-800">{t.leaderboardEmptyTitle}</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">{t.leaderboardEmptySubtitle}</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {entries.map((entry, idx) => {
            const isChampion = entry.score === 4;
            const isEditing = editingId === entry.id;
            const isBusy = busyId === entry.id;

            return (
              <article
                key={entry.id}
                className={`rounded-2xl border p-3.5 sm:p-4 transition-all ${
                  isChampion
                    ? 'bg-gradient-to-r from-amber-50 via-white to-amber-50/70 border-amber-300 shadow-sm'
                    : 'bg-white border-slate-200 shadow-xs'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Left: Rank + Avatar + Nickname + 4/4 Champion Crown */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold font-mono-tabular shrink-0 ${
                        isChampion
                          ? 'bg-amber-400 text-amber-950 shadow-xs'
                          : idx === 0
                          ? 'bg-indigo-700 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isChampion ? <Crown className="w-4 h-4" /> : `#${idx + 1}`}
                    </div>

                    <div
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${getAvatarColorClass(
                        entry.nickname,
                        isChampion,
                      )}`}
                    >
                      {getInitials(entry.nickname)}
                    </div>

                    <div className="min-w-0 flex-1">
                      {isEditing ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="text"
                            value={editingNick}
                            onChange={(e) => setEditingNick(e.target.value)}
                            maxLength={LIMITS.NICKNAME_MAX}
                            className="min-h-[34px] w-40 px-2.5 py-1 rounded-lg border border-indigo-400 text-xs font-semibold text-slate-900 bg-white focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleSaveEditNick(entry)}
                            className="px-2 py-1 rounded-lg bg-indigo-700 text-white text-[11px] font-bold cursor-pointer"
                          >
                            {t.saveChampionBtn}
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="p-1 rounded-lg bg-slate-100 text-slate-600 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-sm sm:text-base font-bold text-slate-900 truncate">
                            {entry.nickname}
                          </span>
                          {isChampion && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-extrabold shadow-2xs whitespace-nowrap">
                              <Crown className="w-3 h-3 shrink-0" />
                              <span>{t.championBadge}</span>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right: Score Pill + Admin Edit/Remove */}
                  <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                    <span
                      className={`px-2.5 py-1 rounded-xl text-xs font-extrabold font-mono-tabular whitespace-nowrap ${
                        isChampion
                          ? 'bg-amber-400 text-amber-950'
                          : entry.score >= 3
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : 'bg-slate-100 text-slate-800 border border-slate-200'
                      }`}
                    >
                      {entry.score}/4 {t.scoreLabel}
                    </span>

                    {isAdmin && !isEditing && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            setEditingId(entry.id);
                            setEditingNick(entry.nickname);
                          }}
                          className="min-h-[30px] px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          aria-label={`${t.editChampionBtn}: ${entry.nickname}`}
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>{t.editChampionBtn}</span>
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleRemove(entry.id)}
                          className="min-h-[30px] px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                          aria-label={`${t.removeChampionBtn}: ${entry.nickname}`}
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>{t.removeChampionBtn}</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* 4 Draw Time Accuracy Checkmarks */}
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {drawColumns.map((col) => {
                    const verified = entry[col.key];
                    const Tag = isAdmin ? 'button' : 'div';
                    return (
                      <Tag
                        key={col.key}
                        {...(isAdmin
                          ? {
                              type: 'button' as const,
                              disabled: isBusy,
                              onClick: () => handleToggleDraw(entry, col.key),
                            }
                          : {})}
                        className={`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-between gap-1.5 transition-all ${
                          verified
                            ? `${col.activeClass} font-bold`
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        } ${isAdmin ? 'cursor-pointer hover:opacity-90 active:scale-[0.98]' : ''}`}
                      >
                        <span className="truncate">{col.label}</span>
                        {verified ? (
                          <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </span>
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-slate-300 bg-white flex items-center justify-center shrink-0">
                            <Minus className="w-2.5 h-2.5 text-slate-400" />
                          </span>
                        )}
                      </Tag>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
