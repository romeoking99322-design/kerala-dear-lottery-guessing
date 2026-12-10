import React from 'react';
import { BarChart3, CheckCircle2, Trash2 } from 'lucide-react';
import type { RoomInfo, Translations } from '../i18n';
import type { GroupPoll } from '../types';

interface PollCardProps {
  poll: GroupPoll;
  selectedOptionIndex: number | null;
  isAdmin: boolean;
  voting: boolean;
  deleting: boolean;
  t: Translations;
  roomInfo: RoomInfo;
  onVote: (pollId: string, optionIndex: number) => void;
  onDelete: (pollId: string) => void;
}

export function PollCard({
  poll,
  selectedOptionIndex,
  isAdmin,
  voting,
  deleting,
  t,
  roomInfo,
  onVote,
  onDelete,
}: PollCardProps) {
  const totalVotes = poll.counts.reduce((sum, count) => sum + (count || 0), 0);
  const voteWord = totalVotes === 1 ? t.voteLabel : t.votesLabel;

  const formatTime = () => {
    if (!poll.createdAt || typeof poll.createdAt.toDate !== 'function') return t.justNow;
    return poll.createdAt.toDate().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <article className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-3">
      {/* Header Row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[11px] font-bold whitespace-nowrap">
            <BarChart3 className="w-3 h-3" />
            <span>{t.livePollBadge}</span>
          </span>
          <span className="text-xs text-slate-500 truncate">
            {t.pollByLabel}: <strong className="text-slate-800">{poll.createdBy}</strong>
          </span>
          {poll.isAdmin && (
            <span className="px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-bold">
              {t.adminTag}
            </span>
          )}
          <span className="text-[11px] font-mono-tabular text-slate-400">{formatTime()}</span>
        </div>

        {isAdmin && (
          <button
            type="button"
            disabled={deleting}
            onClick={() => onDelete(poll.id)}
            className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-[11px] font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Trash2 className="w-3 h-3" />
            <span>{t.deletePollBtn}</span>
          </button>
        )}
      </div>

      {/* Question */}
      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
        {poll.question}
      </h3>

      {/* Options with Live Progress Bars */}
      <div className="space-y-2">
        {poll.options.map((optionLabel, idx) => {
          const count = poll.counts[idx] ?? 0;
          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isSelected = selectedOptionIndex === idx;

          return (
            <button
              key={idx}
              type="button"
              disabled={voting}
              onClick={() => onVote(poll.id, idx)}
              aria-pressed={isSelected}
              className={`relative w-full min-h-[44px] rounded-xl border text-left overflow-hidden transition-all cursor-pointer disabled:opacity-75 ${
                isSelected
                  ? 'border-indigo-700 bg-indigo-50/40 ring-1 ring-indigo-700'
                  : 'border-slate-200 bg-slate-50 hover:border-teal-600 hover:bg-white'
              }`}
            >
              {/* Animated Progress Fill */}
              <div
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                  isSelected ? 'bg-indigo-100/90' : 'bg-teal-100/75'
                }`}
                style={{ width: `${pct}%` }}
              />

              <div className="relative z-10 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  {isSelected ? (
                    <CheckCircle2 className="w-4 h-4 text-indigo-700 shrink-0" />
                  ) : (
                    <span className="w-4 h-4 rounded-full border border-slate-300 bg-white shrink-0" />
                  )}
                  <span
                    className={`text-xs sm:text-sm font-semibold break-words ${
                      isSelected ? 'text-indigo-950' : 'text-slate-900'
                    }`}
                  >
                    {optionLabel}
                  </span>
                  {isSelected && (
                    <span className="px-1.5 py-0.5 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-bold shrink-0">
                      {t.yourVoteLabel}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 font-mono-tabular text-xs">
                  <span className="text-slate-600">({count})</span>
                  <span className={`font-bold min-w-[36px] text-right ${roomInfo.accentTextClass}`}>
                    {pct}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer Meta */}
      <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] text-slate-500">
        <span>{t.tapToVoteHint}</span>
        <span className="font-semibold font-mono-tabular text-slate-700">
          {totalVotes} {voteWord}
        </span>
      </div>
    </article>
  );
}
