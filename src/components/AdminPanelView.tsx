import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Ban,
  BarChart3,
  Check,
  Copy,
  Download,
  KeyRound,
  Lock,
  MessageSquare,
  Pin,
  Plus,
  Send,
  ShieldCheck,
  Trash2,
  Trophy,
  UserX,
  X,
} from 'lucide-react';
import { ROOM_ORDER, type Translations } from '../i18n';
import type {
  ChatMessage,
  GroupPoll,
  Language,
  LeaderboardEntry,
  MutedUser,
  RoomId,
  RoomMeta,
} from '../types';
import { buildStandaloneHtml } from '../utils/exportSingleHtml';
import {
  isValidNickname,
  LIMITS,
  normalizeNickname,
  sanitizeMuteReason,
  sanitizeNickname,
} from '../utils/spamFilter';
import { BrandLogo } from './BrandLogo';
import { LeaderboardView } from './LeaderboardView';
import { StickerMessageCard } from './StickerPicker';
import { resolveSticker } from '../utils/stickers';

type AdminTab = 'messages' | 'polls' | 'leaderboard' | 'users' | 'security';

interface AdminPanelViewProps {
  lang: Language;
  activeRoom: RoomId;
  roomMeta: RoomMeta | null;
  messages: ChatMessage[];
  loadingMessages: boolean;
  polls: GroupPoll[];
  leaderboard: LeaderboardEntry[];
  loadingLeaderboard: boolean;
  mutedUsers: MutedUser[];
  isAdmin: boolean;
  t: Translations;
  onSelectRoom: (roomId: RoomId) => void;
  onBackToWebsite: () => void;
  onVerifyPin: (pin: string) => Promise<boolean>;
  onLockAdmin: () => void;
  onChangePin: (newPin: string) => Promise<boolean>;
  onSaveAnnouncement: (roomId: RoomId, announcement: string) => Promise<void>;
  onPinMessage: (messageId: string, senderName: string, text: string) => Promise<void>;
  onDeleteMessage: (messageId: string) => Promise<void>;
  onSendAdminMessage: (roomId: RoomId, text: string) => Promise<void>;
  onCreatePoll: (question: string, options: string[]) => Promise<void>;
  onDeletePoll: (pollId: string) => Promise<void>;
  onAddLeaderboardEntry: (payload: {
    nickname: string;
    kerala: boolean;
    dear1pm: boolean;
    dear6pm: boolean;
    dear8pm: boolean;
  }) => Promise<void>;
  onUpdateLeaderboardEntry: (
    entry: LeaderboardEntry,
    patch: Partial<Pick<LeaderboardEntry, 'nickname' | 'kerala' | 'dear1pm' | 'dear6pm' | 'dear8pm'>>,
  ) => Promise<void>;
  onDeleteLeaderboardEntry: (entryId: string) => Promise<void>;
  onMuteUser: (payload: { nickname: string; clientId: string; reason: string }) => Promise<void>;
  onUnmuteUser: (muteId: string) => Promise<void>;
  onClearRoomMessages: (roomId: RoomId) => Promise<void>;
}

export function AdminPanelView({
  lang,
  activeRoom,
  roomMeta,
  messages,
  loadingMessages,
  polls,
  leaderboard,
  loadingLeaderboard,
  mutedUsers,
  isAdmin,
  t,
  onSelectRoom,
  onBackToWebsite,
  onVerifyPin,
  onLockAdmin,
  onChangePin,
  onSaveAnnouncement,
  onPinMessage,
  onDeleteMessage,
  onSendAdminMessage,
  onCreatePoll,
  onDeletePoll,
  onAddLeaderboardEntry,
  onUpdateLeaderboardEntry,
  onDeleteLeaderboardEntry,
  onMuteUser,
  onUnmuteUser,
  onClearRoomMessages,
}: AdminPanelViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('messages');

  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [verifying, setVerifying] = useState(false);

  // Room banner & official message draft & feedback
  const [bannerDraft, setBannerDraft] = useState('');
  const [savingBanner, setSavingBanner] = useState(false);
  const [bannerSavedMsg, setBannerSavedMsg] = useState('');
  const [adminMsgDraft, setAdminMsgDraft] = useState('');
  const [sendingAdminMsg, setSendingAdminMsg] = useState(false);
  const [adminMsgSent, setAdminMsgSent] = useState(false);
  const [busyMsgId, setBusyMsgId] = useState<string | null>(null);

  // Clear room state
  const [confirmingClear, setConfirmingClear] = useState(false);
  const [clearingRoom, setClearingRoom] = useState(false);
  const [clearSuccessMsg, setClearSuccessMsg] = useState('');

  // Poll creation state
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);
  const [pollError, setPollError] = useState('');
  const [creatingPoll, setCreatingPoll] = useState(false);
  const [deletingPollId, setDeletingPollId] = useState<string | null>(null);

  // Mute user state
  const [muteNick, setMuteNick] = useState('');
  const [muteReason, setMuteReason] = useState('');
  const [muteError, setMuteError] = useState('');
  const [muting, setMuting] = useState(false);
  const [unmutingId, setUnmutingId] = useState<string | null>(null);

  // Change PIN & export state
  const [newPin, setNewPin] = useState('');
  const [newPinMsg, setNewPinMsg] = useState('');
  const [newPinError, setNewPinError] = useState('');
  const [updatingPin, setUpdatingPin] = useState(false);
  const [copiedHtml, setCopiedHtml] = useState(false);

  useEffect(() => {
    setBannerDraft(roomMeta?.announcement || '');
  }, [roomMeta?.announcement, activeRoom]);

  useEffect(() => {
    setConfirmingClear(false);
    setClearSuccessMsg('');
    setBannerSavedMsg('');
  }, [activeRoom]);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = pinInput.trim();
    if (!/^[0-9]{4,12}$/.test(trimmed)) {
      setPinError(t.pinFormatError);
      return;
    }
    setVerifying(true);
    setPinError('');
    try {
      const ok = await onVerifyPin(trimmed);
      if (ok) {
        setPinInput('');
      } else {
        setPinError(t.adminWrongPin);
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleSaveRoomBanner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setSavingBanner(true);
    setBannerSavedMsg('');
    try {
      await onSaveAnnouncement(activeRoom, bannerDraft);
      setBannerSavedMsg(t.doneBtn);
      setTimeout(() => setBannerSavedMsg(''), 2000);
    } finally {
      setSavingBanner(false);
    }
  };

  const handleAdminMsgSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || sendingAdminMsg) return;
    const clean = adminMsgDraft.trim();
    if (!clean) return;
    setSendingAdminMsg(true);
    setAdminMsgSent(false);
    try {
      await onSendAdminMessage(activeRoom, clean);
      setAdminMsgDraft('');
      setAdminMsgSent(true);
      setTimeout(() => setAdminMsgSent(false), 2000);
    } finally {
      setSendingAdminMsg(false);
    }
  };

  const handleConfirmClearRoom = async () => {
    if (!isAdmin || clearingRoom) return;
    setClearingRoom(true);
    setClearSuccessMsg('');
    try {
      await onClearRoomMessages(activeRoom);
      setConfirmingClear(false);
      setClearSuccessMsg(t.roomClearedMsg);
    } finally {
      setClearingRoom(false);
    }
  };

  const handlePollCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    setPollError('');
    const q = pollQuestion.trim().slice(0, LIMITS.POLL_QUESTION_MAX);
    if (q.length < LIMITS.POLL_QUESTION_MIN) {
      setPollError(t.pollQuestionError);
      return;
    }
    const cleanOpts = pollOptions
      .map((o) => o.trim().slice(0, LIMITS.POLL_OPTION_MAX))
      .filter(Boolean);
    if (cleanOpts.length < 2 || cleanOpts.length > 4) {
      setPollError(t.pollOptionsError);
      return;
    }
    setCreatingPoll(true);
    try {
      await onCreatePoll(q, cleanOpts);
      setPollQuestion('');
      setPollOptions(['', '']);
    } catch (err) {
      setPollError(err instanceof Error ? err.message : 'Failed to publish poll.');
    } finally {
      setCreatingPoll(false);
    }
  };

  const handleMuteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const clean = sanitizeNickname(muteNick);
    if (!isValidNickname(clean)) {
      setMuteError(t.nicknameError);
      return;
    }
    const norm = normalizeNickname(clean);
    if (mutedUsers.some((m) => m.normalizedNickname === norm)) {
      setMuteError(t.alreadyMutedMsg);
      return;
    }
    setMuteError('');
    setMuting(true);
    try {
      await onMuteUser({
        nickname: clean,
        clientId: '',
        reason: sanitizeMuteReason(muteReason),
      });
      setMuteNick('');
      setMuteReason('');
    } catch (err) {
      setMuteError(err instanceof Error ? err.message : 'Unable to mute user.');
    } finally {
      setMuting(false);
    }
  };

  const handlePinUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPin.trim();
    if (!/^[0-9]{4,12}$/.test(trimmed)) {
      setNewPinError(t.pinFormatError);
      setNewPinMsg('');
      return;
    }
    setUpdatingPin(true);
    setNewPinError('');
    setNewPinMsg('');
    try {
      const ok = await onChangePin(trimmed);
      if (ok) {
        setNewPin('');
        setNewPinMsg(t.pinUpdatedMsg);
      } else {
        setNewPinError(t.adminWrongPin);
      }
    } finally {
      setUpdatingPin(false);
    }
  };

  const handleDownloadHtml = () => {
    const htmlContent = buildStandaloneHtml(lang);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyHtml = async () => {
    const htmlContent = buildStandaloneHtml(lang);
    try {
      await navigator.clipboard.writeText(htmlContent);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2500);
    } catch {
      handleDownloadHtml();
    }
  };

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'messages', label: t.adminMessagesTab, icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { id: 'polls', label: t.adminPollsTab, icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { id: 'leaderboard', label: t.adminLeaderboardTab, icon: <Trophy className="w-3.5 h-3.5" /> },
    { id: 'users', label: t.adminUsersTab, icon: <Ban className="w-3.5 h-3.5" /> },
    { id: 'security', label: t.adminSecurityTab, icon: <KeyRound className="w-3.5 h-3.5" /> },
  ];

  const renderRoomSelector = () => (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-slate-600">{t.selectRoomLabel}</label>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {ROOM_ORDER.map((rid) => {
          const r = t.rooms[rid];
          const selected = activeRoom === rid;
          return (
            <button
              key={rid}
              type="button"
              onClick={() => onSelectRoom(rid)}
              className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer truncate ${
                selected
                  ? `bg-gradient-to-r ${r.gradientClass} text-white border-transparent shadow-xs`
                  : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
              }`}
            >
              {r.name}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      {/* Dedicated Hidden Admin Header */}
      <header className="sticky top-0 z-30 h-14 sm:h-16 bg-slate-900 text-white border-b border-slate-800 shadow-sm">
        <div className="max-w-5xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToWebsite}
            className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToWebsiteBtn}</span>
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <BrandLogo size="sm" />
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <h1 className="text-sm sm:text-base font-bold truncate">{t.adminPanelTitle}</h1>
          </div>

          {isAdmin ? (
            <button
              type="button"
              onClick={onLockAdmin}
              className="min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Lock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.adminLockBtn}</span>
            </button>
          ) : (
            <div className="w-20 shrink-0" aria-hidden="true" />
          )}
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-6">
        {!isAdmin ? (
          /* PIN Gate Screen */
          <div className="max-w-md mx-auto mt-6 sm:mt-12 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t.adminPanelTitle}</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{t.adminPanelSubtitle}</p>
              </div>
            </div>

            <form onSubmit={handleUnlock} className="space-y-3">
              <input
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError('');
                }}
                placeholder={t.adminPinPlaceholder}
                maxLength={12}
                autoFocus
                className="w-full min-h-[48px] px-4 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono-tabular text-base focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
              />
              {pinError && <p className="text-xs font-semibold text-rose-600">{pinError}</p>}
              <button
                type="submit"
                disabled={verifying}
                className="w-full min-h-[48px] px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>{t.adminUnlockBtn}</span>
              </button>
            </form>

            <div className="pt-2 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={onBackToWebsite}
                className="text-xs font-semibold text-indigo-700 hover:underline cursor-pointer"
              >
                ← {t.backToWebsiteBtn}
              </button>
            </div>
          </div>
        ) : (
          /* Unlocked Admin Control Panel */
          <div className="space-y-5">
            {/* Admin Navigation Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-xs overflow-x-auto">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-indigo-700 to-teal-700 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: ROOMS, MESSAGES, PINNING & CLEAR ROOM */}
            {activeTab === 'messages' && (
              <div className="space-y-5">
                {renderRoomSelector()}

                {/* Send Official Admin Message (stores isAdmin: true in Firestore) */}
                <section className="bg-white border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[11px] font-extrabold">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Admin</span>
                      </span>
                      <span>{t.rooms[activeRoom].name}</span>
                    </h2>
                    {adminMsgSent && (
                      <span className="text-xs font-bold text-emerald-700">✓ {t.doneBtn}</span>
                    )}
                  </div>
                  <form onSubmit={handleAdminMsgSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={adminMsgDraft}
                      onChange={(e) => setAdminMsgDraft(e.target.value)}
                      maxLength={LIMITS.MESSAGE_MAX}
                      placeholder={t.messagePlaceholder}
                      className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <button
                      type="submit"
                      disabled={sendingAdminMsg || !adminMsgDraft.trim()}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 hover:from-indigo-800 hover:to-teal-800 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Send className="w-4 h-4" />
                      <span>{sendingAdminMsg ? t.sendingBtn : t.sendBtn}</span>
                    </button>
                  </form>
                </section>

                {/* Edit Pinned Room Banner */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                      <Pin className="w-4 h-4 text-amber-600" />
                      <span>
                        {t.pinnedBannerTitle} · {t.rooms[activeRoom].name}
                      </span>
                    </h2>
                    {bannerSavedMsg && (
                      <span className="text-xs font-bold text-emerald-700">{bannerSavedMsg}</span>
                    )}
                  </div>
                  <form onSubmit={handleSaveRoomBanner} className="space-y-2">
                    <textarea
                      value={bannerDraft}
                      onChange={(e) => setBannerDraft(e.target.value)}
                      maxLength={LIMITS.ANNOUNCEMENT_MAX}
                      rows={2}
                      placeholder={t.bannerPlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-xs sm:text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] text-slate-500">{t.bannerResetHint}</span>
                      <button
                        type="submit"
                        disabled={savingBanner}
                        className="min-h-[38px] px-4 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                      >
                        {t.saveBannerBtn}
                      </button>
                    </div>
                  </form>
                </section>

                {/* Live Messages Moderation List */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">
                      {t.liveDividerLabel} · {t.rooms[activeRoom].name}
                    </h2>
                    <span className="text-xs font-mono-tabular text-slate-500">
                      {messages.length}
                    </span>
                  </div>

                  {loadingMessages ? (
                    <p className="text-xs text-slate-500 py-4 text-center">{t.loadingMessages}</p>
                  ) : messages.length === 0 ? (
                    <p className="text-xs text-slate-500 py-4 text-center">{t.noLiveMessagesYet}</p>
                  ) : (
                    <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                      {[...messages].reverse().map((msg) => {
                        const senderMuted = mutedUsers.some(
                          (m) =>
                            m.normalizedNickname === normalizeNickname(msg.nickname) ||
                            (msg.clientId && m.clientId === msg.clientId),
                        );
                        const isBusy = busyMsgId === msg.id;
                        const sticker = resolveSticker(msg);
                        return (
                          <div
                            key={msg.id}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 text-xs">
                                <span className="font-bold text-slate-900 truncate">
                                  {msg.nickname}
                                </span>
                                {msg.isAdmin && (
                                  <span
                                    title={t.adminTag}
                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[10px] font-extrabold tracking-wide shrink-0"
                                  >
                                    <ShieldCheck className="w-2.5 h-2.5 shrink-0" />
                                    <span>Admin</span>
                                  </span>
                                )}
                                {senderMuted && (
                                  <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold">
                                    {t.mutedBadge}
                                  </span>
                                )}
                              </div>
                              {sticker ? (
                                <div className="mt-1.5">
                                  <StickerMessageCard sticker={sticker} />
                                </div>
                              ) : (
                                <p className="text-xs sm:text-sm text-slate-700 break-words mt-0.5">
                                  {msg.text}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={async () => {
                                  setBusyMsgId(msg.id);
                                  try {
                                    await onPinMessage(
                                      msg.id,
                                      msg.nickname,
                                      sticker ? sticker.label : msg.text,
                                    );
                                  } finally {
                                    setBusyMsgId(null);
                                  }
                                }}
                                className="min-h-[32px] px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                              >
                                <Pin className="w-3 h-3" />
                                <span>{t.pinMessageBtn}</span>
                              </button>
                              {!msg.isAdmin && !senderMuted && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={async () => {
                                    setBusyMsgId(msg.id);
                                    try {
                                      await onMuteUser({
                                        nickname: msg.nickname,
                                        clientId: msg.clientId || '',
                                        reason: 'Muted via Admin Panel',
                                      });
                                    } finally {
                                      setBusyMsgId(null);
                                    }
                                  }}
                                  className="min-h-[32px] px-2.5 py-1 rounded-lg bg-orange-100 hover:bg-orange-200 text-orange-950 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                                >
                                  <Ban className="w-3 h-3" />
                                  <span>{t.muteBtn}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={async () => {
                                  setBusyMsgId(msg.id);
                                  try {
                                    await onDeleteMessage(msg.id);
                                  } finally {
                                    setBusyMsgId(null);
                                  }
                                }}
                                className="min-h-[32px] px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                              >
                                <Trash2 className="w-3 h-3" />
                                <span>{t.deleteMessageBtn}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* Clear Entire Room */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {t.clearRoomTitle} · {t.rooms[activeRoom].name}
                      </h3>
                      <p className="text-xs text-slate-500">{t.clearRoomSubtitle}</p>
                    </div>
                  </div>

                  {!confirmingClear ? (
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmingClear(true);
                        setClearSuccessMsg('');
                      }}
                      className="min-h-[40px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{t.clearRoomBtn}</span>
                    </button>
                  ) : (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 space-y-2.5">
                      <div className="flex items-start gap-2 text-xs font-semibold text-rose-900">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        <span>{t.clearRoomConfirmText}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={clearingRoom}
                          onClick={handleConfirmClearRoom}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 disabled:opacity-60 text-white text-xs font-bold cursor-pointer"
                        >
                          {clearingRoom ? t.clearingRoomBtn : t.clearRoomConfirmBtn}
                        </button>
                        <button
                          type="button"
                          disabled={clearingRoom}
                          onClick={() => setConfirmingClear(false)}
                          className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-semibold cursor-pointer"
                        >
                          {t.cancelBtn}
                        </button>
                      </div>
                    </div>
                  )}

                  {clearSuccessMsg && (
                    <p className="text-xs font-semibold text-emerald-700">{clearSuccessMsg}</p>
                  )}
                </section>
              </div>
            )}

            {/* TAB 2: GROUP POLLS (CREATE & DELETE) */}
            {activeTab === 'polls' && (
              <div className="space-y-5">
                {renderRoomSelector()}

                <form
                  onSubmit={handlePollCreateSubmit}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3"
                >
                  <h2 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-indigo-700" />
                    <span>
                      {t.createPollInRoomTitle}: {t.rooms[activeRoom].name}
                    </span>
                  </h2>

                  <input
                    type="text"
                    value={pollQuestion}
                    onChange={(e) => {
                      setPollQuestion(e.target.value);
                      if (pollError) setPollError('');
                    }}
                    maxLength={LIMITS.POLL_QUESTION_MAX}
                    placeholder={t.pollQuestionPlaceholder}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                  />

                  <div className="space-y-2">
                    {pollOptions.map((opt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            setPollOptions((prev) =>
                              prev.map((v, i) => (i === idx ? e.target.value : v)),
                            );
                            if (pollError) setPollError('');
                          }}
                          maxLength={LIMITS.POLL_OPTION_MAX}
                          placeholder={`${t.pollOptionPlaceholder} ${idx + 1}`}
                          className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                        />
                        {pollOptions.length > 2 && (
                          <button
                            type="button"
                            onClick={() =>
                              setPollOptions((prev) => prev.filter((_, i) => i !== idx))
                            }
                            aria-label={t.removeOptionBtn}
                            className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {pollOptions.length < 4 && (
                    <button
                      type="button"
                      onClick={() => setPollOptions((prev) => [...prev, ''])}
                      className="text-xs font-bold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{t.addOptionBtn}</span>
                    </button>
                  )}

                  {pollError && <p className="text-xs font-semibold text-rose-600">{pollError}</p>}

                  <button
                    type="submit"
                    disabled={creatingPoll}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-sm font-bold cursor-pointer disabled:opacity-60"
                  >
                    {creatingPoll ? t.publishingPollBtn : t.publishPollBtn}
                  </button>
                </form>

                {/* Active Polls in Selected Room */}
                <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    {t.livePollBadge} · {t.rooms[activeRoom].name}
                  </h3>
                  {polls.length === 0 ? (
                    <p className="text-xs text-slate-500 italic">—</p>
                  ) : (
                    <div className="space-y-2.5">
                      {polls.map((poll) => {
                        const total = (poll.counts || []).reduce((a, b) => a + (b || 0), 0);
                        return (
                          <div
                            key={poll.id}
                            className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
                          >
                            <div className="min-w-0 space-y-1">
                              <div className="text-sm font-bold text-slate-900">{poll.question}</div>
                              <div className="text-xs text-slate-600 flex flex-wrap gap-2">
                                {poll.options.map((opt, idx) => (
                                  <span key={idx}>
                                    {opt} ({poll.counts?.[idx] || 0})
                                  </span>
                                ))}
                              </div>
                              <div className="text-[11px] font-mono-tabular text-slate-500">
                                {total} {total === 1 ? t.voteLabel : t.votesLabel}
                              </div>
                            </div>
                            <button
                              type="button"
                              disabled={deletingPollId === poll.id}
                              onClick={async () => {
                                setDeletingPollId(poll.id);
                                try {
                                  await onDeletePoll(poll.id);
                                } finally {
                                  setDeletingPollId(null);
                                }
                              }}
                              className="min-h-[34px] px-3 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-semibold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>{t.deletePollBtn}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* TAB 3: 4-TIME GUESSING LEADERBOARD MANAGER */}
            {activeTab === 'leaderboard' && (
              <LeaderboardView
                entries={leaderboard}
                loading={loadingLeaderboard}
                isAdmin={true}
                t={t}
                onAddEntry={onAddLeaderboardEntry}
                onUpdateEntry={onUpdateLeaderboardEntry}
                onDeleteEntry={onDeleteLeaderboardEntry}
              />
            )}

            {/* TAB 4: MUTE / UNMUTE USERS */}
            {activeTab === 'users' && (
              <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-4">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
                    <Ban className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{t.mutedUsersTitle}</h2>
                    <p className="text-xs sm:text-sm text-slate-500">{t.mutedUsersSubtitle}</p>
                  </div>
                </div>

                <form onSubmit={handleMuteSubmit} className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={muteNick}
                      onChange={(e) => {
                        setMuteNick(e.target.value);
                        if (muteError) setMuteError('');
                      }}
                      maxLength={LIMITS.NICKNAME_MAX}
                      placeholder={t.muteNicknamePlaceholder}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                    <input
                      type="text"
                      value={muteReason}
                      onChange={(e) => setMuteReason(e.target.value)}
                      maxLength={LIMITS.MUTE_REASON_MAX}
                      placeholder={t.muteReasonPlaceholder}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                  </div>
                  {muteError && <p className="text-xs font-semibold text-rose-600">{muteError}</p>}
                  <button
                    type="submit"
                    disabled={muting}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <UserX className="w-4 h-4" />
                    <span>{t.muteUserBtn}</span>
                  </button>
                </form>

                {mutedUsers.length === 0 ? (
                  <p className="text-xs text-slate-500 italic">{t.noMutedUsersMsg}</p>
                ) : (
                  <div className="space-y-2">
                    {mutedUsers.map((mu) => (
                      <div
                        key={mu.id}
                        className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-rose-50/70 border border-rose-200"
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {mu.nickname}
                          </div>
                          {mu.reason && (
                            <div className="text-[11px] text-rose-700 truncate">{mu.reason}</div>
                          )}
                        </div>
                        <button
                          type="button"
                          disabled={unmutingId === mu.id}
                          onClick={async () => {
                            setUnmutingId(mu.id);
                            try {
                              await onUnmuteUser(mu.id);
                            } finally {
                              setUnmutingId(null);
                            }
                          }}
                          className="min-h-[34px] px-3 py-1 rounded-lg bg-white border border-rose-300 text-rose-800 hover:bg-rose-100 text-xs font-semibold cursor-pointer shrink-0 disabled:opacity-50"
                        >
                          {t.unmuteUserBtn}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* TAB 5: CHANGE ADMIN PIN & SINGLE-FILE EXPORT */}
            {activeTab === 'security' && (
              <div className="space-y-5">
                <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-3">
                  <div className="flex items-center gap-2">
                    <KeyRound className="w-5 h-5 text-indigo-700" />
                    <h2 className="text-base font-bold text-slate-900">{t.changePinTitle}</h2>
                  </div>

                  <form onSubmit={handlePinUpdate} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-2.5">
                      <input
                        type="password"
                        inputMode="numeric"
                        value={newPin}
                        onChange={(e) => {
                          setNewPin(e.target.value);
                          setNewPinError('');
                          setNewPinMsg('');
                        }}
                        placeholder={t.newPinPlaceholder}
                        maxLength={12}
                        className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 font-mono-tabular text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700"
                      />
                      <button
                        type="submit"
                        disabled={updatingPin}
                        className="min-h-[44px] px-5 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <KeyRound className="w-4 h-4" />
                        <span>{t.updatePinBtn}</span>
                      </button>
                    </div>
                    {newPinError && <p className="text-xs font-medium text-rose-600">{newPinError}</p>}
                    {newPinMsg && <p className="text-xs font-medium text-emerald-700">{newPinMsg}</p>}
                  </form>
                </section>

                <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-xs space-y-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">{t.exportHtmlTitle}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{t.exportHtmlSubtitle}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadHtml}
                      className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-800 hover:to-emerald-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.downloadHtmlBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyHtml}
                      className="flex-1 min-h-[44px] px-4 py-2 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-100 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedHtml ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span className="text-emerald-700">{t.copiedMsg}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>{t.copyHtmlBtn}</span>
                        </>
                      )}
                    </button>
                  </div>
                </section>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
