import React, { useEffect, useState } from 'react';
import { BarChart3, Plus, ShieldAlert, Trash2, X } from 'lucide-react';
import type { Translations } from '../i18n';
import { containsExternalUrl, containsPhoneNumber, LIMITS } from '../utils/spamFilter';

interface PollModalProps {
  isOpen: boolean;
  isAdmin: boolean;
  t: Translations;
  onClose: () => void;
  onCreatePoll: (question: string, options: string[]) => Promise<void>;
}

export function PollModal({
  isOpen,
  isAdmin,
  t,
  onClose,
  onCreatePoll,
}: PollModalProps) {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setQuestion('');
      setOptions(['', '']);
      setError('');
      setSubmitting(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOptionChange = (idx: number, val: string) => {
    setOptions((prev) => prev.map((item, i) => (i === idx ? val : item)));
    if (error) setError('');
  };

  const handleAddOption = () => {
    if (options.length >= 4) return;
    setOptions((prev) => [...prev, '']);
  };

  const handleRemoveOption = (idx: number) => {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, i) => i !== idx));
    if (error) setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanQuestion = question.trim().slice(0, LIMITS.POLL_QUESTION_MAX);
    if (cleanQuestion.length < LIMITS.POLL_QUESTION_MIN) {
      setError(t.pollQuestionError);
      return;
    }

    const cleanOptions = options
      .map((opt) => opt.trim().slice(0, LIMITS.POLL_OPTION_MAX))
      .filter((opt) => opt.length > 0);

    if (cleanOptions.length < 2 || cleanOptions.length > 4) {
      setError(t.pollOptionsError);
      return;
    }

    if (!isAdmin) {
      const textsToCheck = [cleanQuestion, ...cleanOptions];
      for (const item of textsToCheck) {
        if (containsExternalUrl(item)) {
          setError(t.urlBlockedError);
          return;
        }
        if (containsPhoneNumber(item)) {
          setError(t.phoneBlockedError);
          return;
        }
      }
    }

    setSubmitting(true);
    try {
      await onCreatePoll(cleanQuestion, cleanOptions);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create poll.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="poll-modal-title"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-slate-200 shadow-xl p-5 sm:p-6 max-h-[92vh] overflow-y-auto">
        <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-4 sm:hidden" />

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <h2 id="poll-modal-title" className="text-lg font-bold text-slate-900">
                {t.pollModalTitle}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {t.pollModalSubtitle}
              </p>
            </div>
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
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="poll-question-input"
                className="text-xs font-semibold text-slate-800"
              >
                {t.pollQuestionLabel}
              </label>
              <span className="text-[11px] font-mono-tabular text-slate-400">
                {question.trim().length}/{LIMITS.POLL_QUESTION_MAX}
              </span>
            </div>
            <input
              id="poll-question-input"
              type="text"
              value={question}
              onChange={(e) => {
                setQuestion(e.target.value);
                if (error) setError('');
              }}
              maxLength={LIMITS.POLL_QUESTION_MAX}
              placeholder={t.pollQuestionPlaceholder}
              autoFocus
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm sm:text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:border-indigo-700"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-800">{t.pollOptionsLabel}</span>
              {options.length < 4 && (
                <button
                  type="button"
                  onClick={handleAddOption}
                  className="px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 hover:bg-teal-100 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t.addOptionBtn}</span>
                </button>
              )}
            </div>

            {options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold font-mono-tabular flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => handleOptionChange(idx, e.target.value)}
                  maxLength={LIMITS.POLL_OPTION_MAX}
                  placeholder={`${t.pollOptionPlaceholder} ${idx + 1}`}
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:border-indigo-700"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(idx)}
                    aria-label={t.removeOptionBtn}
                    className="min-h-[44px] min-w-[40px] flex items-center justify-center rounded-xl border border-slate-200 text-slate-500 hover:text-rose-700 hover:bg-rose-50 hover:border-rose-200 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {error && (
            <div
              role="alert"
              className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-800 flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{error}</span>
            </div>
          )}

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
              disabled={submitting}
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 hover:from-indigo-800 hover:to-teal-800 disabled:opacity-60 text-white text-sm font-semibold transition-all inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <BarChart3 className="w-4 h-4" />
              <span>{submitting ? t.publishingPollBtn : t.publishPollBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
