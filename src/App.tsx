import React, { useEffect, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Ban,
  Check,
  ChevronDown,
  Clock,
  Copy,
  CornerUpLeft,
  Globe,
  Loader2,
  Lock,
  MessageSquare,
  Pin,
  RefreshCw,
  Search,
  Send,
  Settings,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Smile,
  Star,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import { AddToHomeModal } from './components/AddToHomeModal';
import { AdminPanelView } from './components/AdminPanelView';
import { BrandLogo } from './components/BrandLogo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LeaderboardView } from './components/LeaderboardView';
import { NicknameModal } from './components/NicknameModal';
import { PollCard } from './components/PollCard';
import { RoomBannerBackdrop, RoomBannerBadgeIcon } from './components/RoomBannerArt';
import { SettingsView } from './components/SettingsView';
import { StickerMessageCard, StickerPicker } from './components/StickerPicker';
import { db, handleFirestoreError, OperationType, testConnection } from './firebase';
import { ROOM_ORDER, TRANSLATIONS } from './i18n';
import type {
  ChatMessage,
  GroupPoll,
  Language,
  LeaderboardEntry,
  MutedUser,
  ReplyReference,
  RoomId,
  RoomMeta,
} from './types';
import { getAvatarColorClass, getInitials } from './utils/avatar';
import { getIstDayKey, getIstMidnightStartMs, isMessageFromTodayIst } from './utils/istTime';
import {
  containsExternalUrl,
  containsPhoneNumber,
  containsProfanity,
  getOrCreateClientId,
  isValidNickname,
  LIMITS,
  normalizeNickname,
  sanitizeAnnouncement,
  sanitizeMessage,
  sanitizeMuteReason,
  sanitizeNickname,
} from './utils/spamFilter';
import { type ChatSticker, resolveSticker } from './utils/stickers';

const LANG_OPTIONS: { code: Language; label: string; shortLabel: string }[] = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'bn', label: 'বাংলা', shortLabel: 'বাংলা' },
  { code: 'ml', label: 'മലയാളം', shortLabel: 'മലയാളം' },
  { code: 'ta', label: 'தமிழ்', shortLabel: 'தமிழ்' },
];

const ROOM_BANNER_TITLES: Record<RoomId, string> = {
  kerala: 'KERALA LOTTERY',
  dear_1pm: 'DEAR LOTTERY 1 PM',
  dear_6pm: 'DEAR LOTTERY 6 PM',
  dear_8pm: 'DEAR LOTTERY 8 PM',
};

type AppView = 'lobby' | 'room';

function isAdminHashRoute(hash: string): boolean {
  const cleaned = hash
    .replace(/^#\/?/, '')
    .split('?')[0]
    .replace(/\/+$/, '')
    .trim()
    .toLowerCase();
  return cleaned === 'admin' || cleaned === 'admin-panel';
}

function isNetworkOrOfflineError(error: unknown): boolean {
  if (typeof navigator !== 'undefined' && !navigator.onLine) return true;
  if (!error || typeof error !== 'object') {
    return String(error).toLowerCase().includes('timeout');
  }
  const errObj = error as { code?: unknown; message?: unknown };
  const code = typeof errObj.code === 'string' ? errObj.code.toLowerCase() : '';
  const msg = typeof errObj.message === 'string' ? errObj.message.toLowerCase() : '';
  if (code.includes('permission-denied')) return false;
  return (
    code === 'unavailable' ||
    code === 'deadline-exceeded' ||
    code === 'aborted' ||
    msg.includes('network') ||
    msg.includes('offline') ||
    msg.includes('timeout') ||
    msg.includes('failed to fetch') ||
    msg.includes('unavailable')
  );
}

function withWriteTimeout<T>(promise: Promise<T>, timeoutMs = 12000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = window.setTimeout(() => {
      reject(new Error('network_timeout'));
    }, timeoutMs);
    promise.then(
      (res) => {
        window.clearTimeout(timer);
        resolve(res);
      },
      (err) => {
        window.clearTimeout(timer);
        reject(err);
      },
    );
  });
}

function ChatApp() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('dlkl_lang');
      if (saved === 'en' || saved === 'bn' || saved === 'ml' || saved === 'ta') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isAdminHashRoute(window.location.hash) : false,
  );
  const [view, setView] = useState<AppView>('lobby');
  const [lobbyTab, setLobbyTab] = useState<'rooms' | 'leaderboard'>('rooms');
  const [activeRoom, setActiveRoom] = useState<RoomId>('kerala');
  const [nickname, setNickname] = useState<string>(() => {
    try {
      return sanitizeNickname(localStorage.getItem('dlkl_nickname') || '');
    } catch {
      return '';
    }
  });

  const [adminPin, setAdminPin] = useState<string>(() => {
    try {
      return sessionStorage.getItem('dlkl_admin_pin') || '';
    } catch {
      return '';
    }
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [polls, setPolls] = useState<GroupPoll[]>([]);
  const [userVotes, setUserVotes] = useState<Record<string, number>>({});
  const [loadingMessages, setLoadingMessages] = useState(true);
  const [roomMeta, setRoomMeta] = useState<RoomMeta | null>(null);
  const [isOffline, setIsOffline] = useState(false);

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(true);
  const [mutedUsers, setMutedUsers] = useState<MutedUser[]>([]);

  const [draftMessage, setDraftMessage] = useState('');
  const [replyTarget, setReplyTarget] = useState<ReplyReference | null>(null);
  const [highlightedMsgId, setHighlightedMsgId] = useState<string | null>(null);
  const [composerError, setComposerError] = useState('');
  const [retryableNetworkError, setRetryableNetworkError] = useState(false);
  const [pendingStickerRetry, setPendingStickerRetry] = useState<ChatSticker | null>(null);
  const [sending, setSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [cooldownLeft, setCooldownLeft] = useState<number>(() => {
    try {
      const raw = Number(localStorage.getItem('dlkl_last_sent') || '0');
      if (raw > 0) {
        const diff = Math.ceil((raw + LIMITS.COOLDOWN_SECONDS * 1000 - Date.now()) / 1000);
        return diff > 0 ? diff : 0;
      }
    } catch {
      // ignore storage errors
    }
    return 0;
  });

  const [isNearBottom, setIsNearBottom] = useState(true);
  const [newMessagesWhileAway, setNewMessagesWhileAway] = useState(0);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);
  const [seoExpanded, setSeoExpanded] = useState(false);

  const [isNicknameModalOpen, setIsNicknameModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isStickerOpen, setIsStickerOpen] = useState(false);
  const [isAddToHomeOpen, setIsAddToHomeOpen] = useState(false);
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);

  const [deletingPollId, setDeletingPollId] = useState<string | null>(null);
  const [votingPollId, setVotingPollId] = useState<string | null>(null);

  const [fatalError, setFatalError] = useState<Error | null>(null);
  const [istDayKey, setIstDayKey] = useState<string>(() => getIstDayKey());

  const clientId = useRef<string>(getOrCreateClientId()).current;
  const cleanedRoomDayRef = useRef<Record<string, string>>({});
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const feedScrollRef = useRef<HTMLDivElement | null>(null);
  const prevMsgCountRef = useRef<number>(0);
  const composerInputRef = useRef<HTMLInputElement | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const logoTapRef = useRef<{ count: number; lastTs: number }>({ count: 0, lastTs: 0 });

  if (fatalError) {
    throw fatalError;
  }

  const istMidnightStartMs = getIstMidnightStartMs();
  const visibleMessages = messages.filter((msg) =>
    isMessageFromTodayIst(msg, istDayKey, istMidnightStartMs),
  );

  const t = TRANSLATIONS[lang];
  const isAdmin = Boolean(adminPin);
  const activeRoomInfo = t.rooms[activeRoom];
  const activeMembersCount = activeRoomInfo.activeCount + (isValidNickname(nickname) ? 1 : 0);
  const normalizedOwnNick = isValidNickname(nickname) ? normalizeNickname(nickname) : '';
  const isUserMuted =
    !isAdmin &&
    mutedUsers.some(
      (mu) =>
        (mu.clientId && mu.clientId === clientId) ||
        (normalizedOwnNick && mu.normalizedNickname === normalizedOwnNick),
    );

  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredStarterMessages = normalizedSearch
    ? activeRoomInfo.starterMessages.filter(
        (m) =>
          m.nickname.toLowerCase().includes(normalizedSearch) ||
          m.text.toLowerCase().includes(normalizedSearch),
      )
    : activeRoomInfo.starterMessages;

  const filteredVisibleMessages = normalizedSearch
    ? visibleMessages.filter(
        (m) =>
          m.nickname.toLowerCase().includes(normalizedSearch) ||
          m.text.toLowerCase().includes(normalizedSearch) ||
          (m.stickerValue && m.stickerValue.toLowerCase().includes(normalizedSearch)) ||
          (m.replyToNickname && m.replyToNickname.toLowerCase().includes(normalizedSearch)) ||
          (m.replyToText && m.replyToText.toLowerCase().includes(normalizedSearch)),
      )
    : visibleMessages;

  useEffect(() => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOffline(true);
    }
    testConnection().then((ok) => {
      if (!ok) setIsOffline(true);
    });
    const handleOnline = () => {
      setIsOffline(false);
    };
    const handleOffline = () => {
      setIsOffline(true);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('dlkl_lang', lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (!isLangMenuOpen) return;
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLangMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isLangMenuOpen]);

  useEffect(() => {
    const syncHash = () => {
      const next = isAdminHashRoute(window.location.hash);
      setIsAdminRoute(next);
      if (next) {
        setIsSettingsOpen(false);
        setIsNicknameModalOpen(false);
        setIsStickerOpen(false);
        setIsLangMenuOpen(false);
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  // Watch for 12:00 AM midnight IST boundary so active chats auto-refresh without reload
  useEffect(() => {
    const syncIstDay = () => {
      const next = getIstDayKey();
      setIstDayKey((prev) => (prev === next ? prev : next));
    };
    const interval = setInterval(syncIstDay, 30000);
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') syncIstDay();
    };
    window.addEventListener('focus', syncIstDay);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', syncIstDay);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // 5-second anti-flood countdown timer for regular users
  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = setTimeout(() => {
      setCooldownLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldownLeft]);

  // Real-time listeners for 4-Time Leaderboard & Muted Users
  useEffect(() => {
    const lbQuery = query(
      collection(db, 'community', 'global', 'leaderboard'),
      orderBy('score', 'desc'),
      limit(50),
    );
    const unsubscribeLb = onSnapshot(
      lbQuery,
      (snapshot) => {
        const list: LeaderboardEntry[] = snapshot.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              nickname: typeof data.nickname === 'string' ? data.nickname : 'Member',
              kerala: Boolean(data.kerala),
              dear1pm: Boolean(data.dear1pm),
              dear6pm: Boolean(data.dear6pm),
              dear8pm: Boolean(data.dear8pm),
              score: typeof data.score === 'number' ? data.score : 0,
              updatedBy: typeof data.updatedBy === 'string' ? data.updatedBy : 'Admin',
              createdAt: data.createdAt ?? null,
              updatedAt: data.updatedAt ?? null,
            };
          })
          .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            const bTime = b.updatedAt?.toMillis?.() ?? 0;
            const aTime = a.updatedAt?.toMillis?.() ?? 0;
            return bTime - aTime;
          });
        setLeaderboard(list);
        setLoadingLeaderboard(false);
      },
      (error) => {
        setLoadingLeaderboard(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'community/global/leaderboard');
        } catch (err) {
          setFatalError(err as Error);
        }
      },
    );

    const muteQuery = query(collection(db, 'community', 'global', 'mutedUsers'), limit(100));
    const unsubscribeMuted = onSnapshot(
      muteQuery,
      (snapshot) => {
        const list: MutedUser[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            nickname: typeof data.nickname === 'string' ? data.nickname : '',
            normalizedNickname:
              typeof data.normalizedNickname === 'string' ? data.normalizedNickname : '',
            clientId: typeof data.clientId === 'string' ? data.clientId : '',
            reason: typeof data.reason === 'string' ? data.reason : '',
            mutedBy: typeof data.mutedBy === 'string' ? data.mutedBy : 'Admin',
            createdAt: data.createdAt ?? null,
          };
        });
        setMutedUsers(list);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'community/global/mutedUsers');
        } catch (err) {
          setFatalError(err as Error);
        }
      },
    );

    return () => {
      unsubscribeLb();
      unsubscribeMuted();
    };
  }, []);

  // Real-time listener for room announcement, messages & live polls whenever activeRoom changes
  useEffect(() => {
    let cancelled = false;
    setLoadingMessages(true);
    setIsStickerOpen(false);
    setComposerError('');
    setRetryableNetworkError(false);
    setPendingStickerRetry(null);
    setSearchQuery('');
    setReplyTarget(null);
    setPolls([]);
    setUserVotes({});
    setIsNearBottom(true);
    setNewMessagesWhileAway(0);
    prevMsgCountRef.current = 0;

    const roomPath = `rooms/${activeRoom}`;
    const roomRef = doc(db, 'rooms', activeRoom);

    const unsubscribeRoom = onSnapshot(
      roomRef,
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setRoomMeta({
            roomId: activeRoom,
            announcement: typeof data.announcement === 'string' ? data.announcement : '',
            announcementBy: typeof data.announcementBy === 'string' ? data.announcementBy : 'Admin',
            updatedAt: data.updatedAt ?? null,
          });
        } else {
          setRoomMeta(null);
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, roomPath);
        } catch (err) {
          setFatalError(err as Error);
        }
      },
    );

    const messagesPath = `rooms/${activeRoom}/messages`;
    const messagesQuery = query(
      collection(db, 'rooms', activeRoom, 'messages'),
      orderBy('createdAt', 'desc'),
      limit(80),
    );

    const unsubscribeMessages = onSnapshot(
      messagesQuery,
      (snapshot) => {
        const list: ChatMessage[] = snapshot.docs
          .map((d) => {
            const data = d.data();
            return {
              id: d.id,
              roomId: activeRoom,
              nickname: typeof data.nickname === 'string' ? data.nickname : 'Guest',
              text: typeof data.text === 'string' ? data.text : '',
              type: data.type === 'sticker' ? ('sticker' as const) : ('text' as const),
              stickerId: typeof data.stickerId === 'string' ? data.stickerId : undefined,
              stickerCategory:
                data.stickerCategory === 'numbers' ||
                data.stickerCategory === 'winning' ||
                data.stickerCategory === 'guessing'
                  ? data.stickerCategory
                  : undefined,
              stickerValue: typeof data.stickerValue === 'string' ? data.stickerValue : undefined,
              clientId: typeof data.clientId === 'string' ? data.clientId : '',
              isAdmin: Boolean(data.isAdmin),
              replyToId: typeof data.replyToId === 'string' ? data.replyToId : undefined,
              replyToNickname:
                typeof data.replyToNickname === 'string' ? data.replyToNickname : undefined,
              replyToText: typeof data.replyToText === 'string' ? data.replyToText : undefined,
              dayKey: typeof data.dayKey === 'string' ? data.dayKey : undefined,
              createdAt: data.createdAt ?? null,
            };
          })
          .reverse();
        setMessages(list);
        setLoadingMessages(false);
        setIsOffline(false);
      },
      (error) => {
        setLoadingMessages(false);
        try {
          handleFirestoreError(error, OperationType.LIST, messagesPath);
        } catch (err) {
          setFatalError(err as Error);
        }
      },
    );

    const pollsPath = `rooms/${activeRoom}/polls`;
    const pollsQuery = query(
      collection(db, 'rooms', activeRoom, 'polls'),
      orderBy('createdAt', 'desc'),
      limit(5),
    );

    const unsubscribePolls = onSnapshot(
      pollsQuery,
      (snapshot) => {
        const list: GroupPoll[] = snapshot.docs.map((d) => {
          const data = d.data();
          const rawOptions = Array.isArray(data.options)
            ? data.options.filter((o): o is string => typeof o === 'string')
            : [];
          const rawCounts = Array.isArray(data.counts)
            ? data.counts.map((c) => (typeof c === 'number' ? c : 0))
            : rawOptions.map(() => 0);

          return {
            id: d.id,
            roomId: activeRoom,
            question: typeof data.question === 'string' ? data.question : '',
            options: rawOptions,
            counts: rawCounts,
            createdBy: typeof data.createdBy === 'string' ? data.createdBy : 'Member',
            clientId: typeof data.clientId === 'string' ? data.clientId : '',
            isAdmin: Boolean(data.isAdmin),
            createdAt: data.createdAt ?? null,
            updatedAt: data.updatedAt ?? null,
          };
        });
        setPolls(list);

        list.forEach((poll) => {
          const voteRef = doc(db, 'rooms', activeRoom, 'polls', poll.id, 'votes', clientId);
          getDoc(voteRef)
            .then((voteSnap) => {
              if (cancelled || !voteSnap.exists()) return;
              const optIdx = voteSnap.data()?.optionIndex;
              if (typeof optIdx === 'number') {
                setUserVotes((prev) => ({ ...prev, [poll.id]: optIdx }));
              }
            })
            .catch(() => {
              // ignore individual vote read errors cleanly
            });
        });
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, pollsPath);
        } catch (err) {
          setFatalError(err as Error);
        }
      },
    );

    return () => {
      cancelled = true;
      unsubscribeRoom();
      unsubscribeMessages();
      unsubscribePolls();
    };
  }, [activeRoom, clientId]);

  // Automatically delete expired messages from before 12:00 AM IST today when a room opens or a new IST day begins
  useEffect(() => {
    let cancelled = false;
    if (cleanedRoomDayRef.current[activeRoom] === istDayKey) return;
    cleanedRoomDayRef.current[activeRoom] = istDayKey;

    const cleanupExpired = async () => {
      const safeCutoff = Timestamp.fromMillis(getIstMidnightStartMs() - 5000);
      try {
        while (!cancelled) {
          const expiredSnap = await getDocs(
            query(
              collection(db, 'rooms', activeRoom, 'messages'),
              where('createdAt', '<', safeCutoff),
              limit(100),
            ),
          );
          if (cancelled || expiredSnap.empty) break;
          const batch = writeBatch(db);
          expiredSnap.docs.forEach((d) => batch.delete(d.ref));
          await batch.commit();
          if (expiredSnap.size < 100) break;
        }
      } catch {
        // Ignore concurrent cleanup or offline races gracefully; UI already filters by current IST day
      }
    };

    void cleanupExpired();
    return () => {
      cancelled = true;
    };
  }, [activeRoom, istDayKey]);

  useEffect(() => {
    if (view !== 'room') return;
    const prevCount = prevMsgCountRef.current;
    const currCount = visibleMessages.length;
    prevMsgCountRef.current = currCount;

    if (currCount === 0) return;

    if (prevCount === 0 || isNearBottom) {
      messagesEndRef.current?.scrollIntoView({ behavior: prevCount === 0 ? 'auto' : 'smooth' });
      setNewMessagesWhileAway(0);
    } else if (currCount > prevCount) {
      setNewMessagesWhileAway((prev) => prev + (currCount - prevCount));
    }
  }, [visibleMessages.length, activeRoom, view, isNearBottom]);

  const handleFeedScroll = () => {
    const el = feedScrollRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const near = distanceFromBottom < 90;
    setIsNearBottom(near);
    if (near) {
      setNewMessagesWhileAway(0);
    }
  };

  const handleJumpToLatest = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    setIsNearBottom(true);
    setNewMessagesWhileAway(0);
  };

  const handleEnterRoom = (roomId: RoomId) => {
    setActiveRoom(roomId);
    setIsStickerOpen(false);
    setSearchQuery('');
    setView('room');
  };

  const handleOpenAdminRoute = () => {
    if (typeof window !== 'undefined') {
      window.location.hash = '#admin-panel';
    }
    setIsSettingsOpen(false);
    setIsNicknameModalOpen(false);
    setIsStickerOpen(false);
    setIsLangMenuOpen(false);
    setIsAdminRoute(true);
  };

  const handleDiscreetLogoTap = () => {
    const now = Date.now();
    if (now - logoTapRef.current.lastTs < 1400) {
      logoTapRef.current.count += 1;
    } else {
      logoTapRef.current.count = 1;
    }
    logoTapRef.current.lastTs = now;
    if (logoTapRef.current.count >= 3) {
      logoTapRef.current.count = 0;
      handleOpenAdminRoute();
    }
  };

  const handleExitAdminRoute = () => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setIsAdminRoute(false);
    setView('lobby');
  };

  const handleSaveNickname = (newNick: string) => {
    const cleaned = sanitizeNickname(newNick);
    setNickname(cleaned);
    try {
      localStorage.setItem('dlkl_nickname', cleaned);
    } catch {
      // ignore storage errors
    }
    setComposerError('');
  };

  const handleQuickInsert = (snippet: string) => {
    setComposerError('');
    setDraftMessage((prev) => {
      if (!prev.trim()) {
        return snippet.slice(0, LIMITS.MESSAGE_MAX);
      }
      const needsSpace = !prev.endsWith(' ');
      const combined = `${prev}${needsSpace ? ' ' : ''}${snippet}`;
      return combined.slice(0, LIMITS.MESSAGE_MAX);
    });
    composerInputRef.current?.focus();
  };

  const handleStartReply = (ref: ReplyReference) => {
    setReplyTarget(ref);
    setComposerError('');
    composerInputRef.current?.focus();
  };

  const handleScrollToMessage = (targetId: string) => {
    const escapedId =
      typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
        ? CSS.escape(targetId)
        : targetId.replace(/"/g, '\\"');
    const el = document.querySelector(`[data-msg-id="${escapedId}"]`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedMsgId(targetId);
      setTimeout(() => {
        setHighlightedMsgId((prev) => (prev === targetId ? null : prev));
      }, 1800);
    }
  };

  const handleCreatePoll = async (question: string, options: string[]) => {
    if (!isAdmin) return;
    const cleanNick = isValidNickname(nickname) ? sanitizeNickname(nickname) : t.adminTag;

    const pollsPath = `rooms/${activeRoom}/polls`;
    const initialCounts = options.map(() => 0);

    try {
      const batch = writeBatch(db);
      const pollRef = doc(collection(db, 'rooms', activeRoom, 'polls'));
      batch.set(doc(db, 'adminAudit', pollRef.id), {
        pin: adminPin,
        action: 'admin_post',
        roomId: activeRoom,
        targetId: pollRef.id,
        createdAt: serverTimestamp(),
      });
      batch.set(pollRef, {
        roomId: activeRoom,
        question,
        options,
        counts: initialCounts,
        createdBy: cleanNick,
        clientId,
        isAdmin: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, pollsPath);
    }
  };

  const handleVotePoll = async (pollId: string, optionIndex: number) => {
    setVotingPollId(pollId);
    const pollPath = `rooms/${activeRoom}/polls/${pollId}`;
    try {
      const pollRef = doc(db, 'rooms', activeRoom, 'polls', pollId);
      const voteRef = doc(db, 'rooms', activeRoom, 'polls', pollId, 'votes', clientId);

      await runTransaction(db, async (tx) => {
        const pollSnap = await tx.get(pollRef);
        const voteSnap = await tx.get(voteRef);
        if (!pollSnap.exists()) return;

        const pollData = pollSnap.data();
        const prevCounts: number[] = Array.isArray(pollData.counts)
          ? pollData.counts.map((c: unknown) => (typeof c === 'number' ? c : 0))
          : [];

        if (optionIndex < 0 || optionIndex >= prevCounts.length) return;

        if (voteSnap.exists()) {
          const oldIdx = voteSnap.data()?.optionIndex;
          if (oldIdx === optionIndex) return;
          if (typeof oldIdx === 'number' && oldIdx >= 0 && oldIdx < prevCounts.length) {
            prevCounts[oldIdx] = Math.max(0, prevCounts[oldIdx] - 1);
          }
        }

        prevCounts[optionIndex] = (prevCounts[optionIndex] || 0) + 1;

        tx.set(voteRef, {
          clientId,
          optionIndex,
          updatedAt: serverTimestamp(),
        });
        tx.update(pollRef, {
          counts: prevCounts,
          updatedAt: serverTimestamp(),
        });
      });

      setUserVotes((prev) => ({ ...prev, [pollId]: optionIndex }));
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, pollPath);
      } catch (err) {
        setComposerError(err instanceof Error ? err.message : 'Unable to record vote.');
      }
    } finally {
      setVotingPollId(null);
    }
  };

  const handleDeletePoll = async (pollId: string) => {
    if (!isAdmin) return;
    setDeletingPollId(pollId);
    const targetPath = `rooms/${activeRoom}/polls/${pollId}`;
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `delpoll_${pollId}`), {
        pin: adminPin,
        action: 'delete_poll',
        roomId: activeRoom,
        targetId: pollId,
        createdAt: serverTimestamp(),
      });
      batch.delete(doc(db, 'rooms', activeRoom, 'polls', pollId));
      await batch.commit();
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, targetPath);
      } catch (err) {
        setFatalError(err as Error);
      }
    } finally {
      setDeletingPollId(null);
    }
  };

  const sendTextMessage = async () => {
    if (sending) return;
    setComposerError('');
    setRetryableNetworkError(false);
    setPendingStickerRetry(null);

    if (!isAdmin && !isValidNickname(nickname)) {
      setIsNicknameModalOpen(true);
      return;
    }

    if (isUserMuted) {
      setComposerError(t.mutedUserError);
      return;
    }

    if (!isAdmin && cooldownLeft > 0) {
      setComposerError(`${t.cooldownErrorPrefix} ${cooldownLeft} ${t.cooldownErrorSuffix}`);
      return;
    }

    const cleanText = sanitizeMessage(draftMessage);
    if (!cleanText || cleanText.length < LIMITS.MESSAGE_MIN) {
      setComposerError(t.emptyMessageError);
      return;
    }

    // Strict Messaging Rules: Block links, phone numbers & profanity for non-admins
    if (!isAdmin) {
      if (containsExternalUrl(cleanText)) {
        setComposerError(t.urlBlockedError);
        return;
      }
      if (containsPhoneNumber(cleanText)) {
        setComposerError(t.phoneBlockedError);
        return;
      }
      if (containsProfanity(cleanText)) {
        setComposerError(t.profanityBlockedError);
        return;
      }
    }

    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOffline(true);
      setComposerError(t.networkRetryError);
      setRetryableNetworkError(true);
      return;
    }

    const senderNickname = isValidNickname(nickname)
      ? sanitizeNickname(nickname)
      : 'Admin';

    const replyFields = replyTarget
      ? {
          replyToId: replyTarget.id.slice(0, 128),
          replyToNickname: sanitizeNickname(replyTarget.nickname) || 'Member',
          replyToText: replyTarget.text.trim().slice(0, LIMITS.REPLY_TEXT_MAX) || '...',
        }
      : {};

    setSending(true);
    const messagesPath = `rooms/${activeRoom}/messages`;
    try {
      if (isAdmin) {
        const batch = writeBatch(db);
        const msgRef = doc(collection(db, 'rooms', activeRoom, 'messages'));
        batch.set(doc(db, 'adminAudit', msgRef.id), {
          pin: adminPin,
          action: 'admin_post',
          roomId: activeRoom,
          targetId: msgRef.id,
          createdAt: serverTimestamp(),
        });
        const currentDayKey = getIstDayKey();
        batch.set(msgRef, {
          roomId: activeRoom,
          nickname: senderNickname,
          text: cleanText,
          type: 'text',
          clientId,
          isAdmin: true,
          dayKey: currentDayKey,
          ...replyFields,
          createdAt: serverTimestamp(),
        });
        await withWriteTimeout(batch.commit());
      } else {
        await withWriteTimeout(
          addDoc(collection(db, 'rooms', activeRoom, 'messages'), {
            roomId: activeRoom,
            nickname: sanitizeNickname(nickname),
            text: cleanText,
            type: 'text',
            clientId,
            isAdmin: false,
            dayKey: getIstDayKey(),
            ...replyFields,
            createdAt: serverTimestamp(),
          }),
        );
        try {
          localStorage.setItem('dlkl_last_sent', String(Date.now()));
        } catch {
          // ignore storage errors
        }
        setCooldownLeft(LIMITS.COOLDOWN_SECONDS);
      }
      setIsOffline(false);
      setDraftMessage('');
      setReplyTarget(null);
      setIsNearBottom(true);
      setNewMessagesWhileAway(0);
    } catch (error) {
      if (isNetworkOrOfflineError(error)) {
        setIsOffline(true);
        setComposerError(t.networkRetryError);
        setRetryableNetworkError(true);
      } else {
        try {
          handleFirestoreError(error, OperationType.CREATE, messagesPath);
        } catch (err) {
          setComposerError(err instanceof Error ? err.message : 'Unable to send message.');
        }
      }
    } finally {
      setSending(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    void sendTextMessage();
  };

  const handleSendSticker = async (sticker: ChatSticker) => {
    if (sending) return;
    setComposerError('');
    setRetryableNetworkError(false);
    setPendingStickerRetry(null);

    if (!isAdmin && !isValidNickname(nickname)) {
      setIsStickerOpen(false);
      setIsNicknameModalOpen(true);
      return;
    }
    if (isUserMuted) {
      setComposerError(t.mutedUserError);
      setIsStickerOpen(false);
      return;
    }
    if (!isAdmin && cooldownLeft > 0) {
      setComposerError(`${t.cooldownErrorPrefix} ${cooldownLeft} ${t.cooldownErrorSuffix}`);
      return;
    }
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setIsOffline(true);
      setComposerError(t.networkRetryError);
      setRetryableNetworkError(true);
      setPendingStickerRetry(sticker);
      return;
    }

    const senderNickname = isValidNickname(nickname)
      ? sanitizeNickname(nickname)
      : 'Admin';

    const replyFields = replyTarget
      ? {
          replyToId: replyTarget.id.slice(0, 128),
          replyToNickname: sanitizeNickname(replyTarget.nickname) || 'Member',
          replyToText: replyTarget.text.trim().slice(0, LIMITS.REPLY_TEXT_MAX) || '...',
        }
      : {};

    setSending(true);
    const messagesPath = `rooms/${activeRoom}/messages`;
    try {
      const currentDayKey = getIstDayKey();
      if (isAdmin) {
        const batch = writeBatch(db);
        const msgRef = doc(collection(db, 'rooms', activeRoom, 'messages'));
        batch.set(doc(db, 'adminAudit', msgRef.id), {
          pin: adminPin,
          action: 'admin_post',
          roomId: activeRoom,
          targetId: msgRef.id,
          createdAt: serverTimestamp(),
        });
        batch.set(msgRef, {
          roomId: activeRoom,
          nickname: senderNickname,
          text: sticker.sendText,
          type: 'sticker',
          clientId,
          isAdmin: true,
          dayKey: currentDayKey,
          stickerId: sticker.id,
          stickerCategory: sticker.category,
          stickerValue: sticker.label,
          ...replyFields,
          createdAt: serverTimestamp(),
        });
        await withWriteTimeout(batch.commit());
      } else {
        await withWriteTimeout(
          addDoc(collection(db, 'rooms', activeRoom, 'messages'), {
            roomId: activeRoom,
            nickname: sanitizeNickname(nickname),
            text: sticker.sendText,
            type: 'sticker',
            clientId,
            isAdmin: false,
            dayKey: currentDayKey,
            stickerId: sticker.id,
            stickerCategory: sticker.category,
            stickerValue: sticker.label,
            ...replyFields,
            createdAt: serverTimestamp(),
          }),
        );
        try {
          localStorage.setItem('dlkl_last_sent', String(Date.now()));
        } catch {
          // ignore storage errors
        }
        setCooldownLeft(LIMITS.COOLDOWN_SECONDS);
      }
      setIsOffline(false);
      setReplyTarget(null);
      setIsStickerOpen(false);
      setIsNearBottom(true);
      setNewMessagesWhileAway(0);
    } catch (error) {
      if (isNetworkOrOfflineError(error)) {
        setIsOffline(true);
        setComposerError(t.networkRetryError);
        setRetryableNetworkError(true);
        setPendingStickerRetry(sticker);
      } else {
        try {
          handleFirestoreError(error, OperationType.CREATE, messagesPath);
        } catch (err) {
          setComposerError(err instanceof Error ? err.message : 'Unable to send sticker.');
        }
      }
    } finally {
      setSending(false);
    }
  };

  const handleAdminSendMessage = async (roomId: RoomId, rawText: string) => {
    if (!isAdmin) return;
    const cleanText = sanitizeMessage(rawText);
    if (!cleanText || cleanText.length < LIMITS.MESSAGE_MIN) return;
    const senderNickname = isValidNickname(nickname)
      ? sanitizeNickname(nickname)
      : 'Admin';
    const messagesPath = `rooms/${roomId}/messages`;
    try {
      const batch = writeBatch(db);
      const msgRef = doc(collection(db, 'rooms', roomId, 'messages'));
      batch.set(doc(db, 'adminAudit', msgRef.id), {
        pin: adminPin,
        action: 'admin_post',
        roomId,
        targetId: msgRef.id,
        createdAt: serverTimestamp(),
      });
      batch.set(msgRef, {
        roomId,
        nickname: senderNickname,
        text: cleanText,
        type: 'text',
        clientId,
        isAdmin: true,
        dayKey: getIstDayKey(),
        createdAt: serverTimestamp(),
      });
      await withWriteTimeout(batch.commit());
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, messagesPath);
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    if (!isAdmin) return;
    const targetPath = `rooms/${activeRoom}/messages/${messageId}`;
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `del_${messageId}`), {
        pin: adminPin,
        action: 'delete',
        roomId: activeRoom,
        targetId: messageId,
        createdAt: serverTimestamp(),
      });
      batch.delete(doc(db, 'rooms', activeRoom, 'messages', messageId));
      await batch.commit();
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, targetPath);
      } catch (err) {
        setFatalError(err as Error);
      }
    }
  };

  const handlePinMessage = async (_messageId: string, senderName: string, text: string) => {
    if (!isAdmin) return;
    const roomPath = `rooms/${activeRoom}`;
    try {
      const cleanBanner = sanitizeAnnouncement(`${senderName}: ${text}`);
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `room_${activeRoom}`), {
        pin: adminPin,
        action: 'update_room',
        roomId: activeRoom,
        targetId: activeRoom,
        createdAt: serverTimestamp(),
      });
      batch.set(doc(db, 'rooms', activeRoom), {
        roomId: activeRoom,
        announcement: cleanBanner,
        announcementBy: isValidNickname(nickname) ? sanitizeNickname(nickname) : t.adminTag,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, roomPath);
      } catch (err) {
        setFatalError(err as Error);
      }
    }
  };

  const handleSaveAnnouncement = async (roomId: RoomId, rawAnnouncement: string) => {
    if (!isAdmin) return;
    const roomPath = `rooms/${roomId}`;
    try {
      const cleanBanner = sanitizeAnnouncement(rawAnnouncement);
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `room_${roomId}`), {
        pin: adminPin,
        action: 'update_room',
        roomId,
        targetId: roomId,
        createdAt: serverTimestamp(),
      });
      batch.set(doc(db, 'rooms', roomId), {
        roomId,
        announcement: cleanBanner,
        announcementBy: isValidNickname(nickname) ? sanitizeNickname(nickname) : t.adminTag,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, roomPath);
      } catch (err) {
        setFatalError(err as Error);
      }
    }
  };

  const handleVerifyPin = async (pin: string): Promise<boolean> => {
    try {
      await setDoc(doc(db, 'adminAudit', `verify_${clientId}`), {
        pin,
        action: 'verify',
        roomId: 'kerala',
        targetId: 'verify',
        createdAt: serverTimestamp(),
      });
      setAdminPin(pin);
      try {
        sessionStorage.setItem('dlkl_admin_pin', pin);
      } catch {
        // ignore storage errors
      }
      return true;
    } catch {
      return false;
    }
  };

  const handleLockAdmin = () => {
    setAdminPin('');
    try {
      sessionStorage.removeItem('dlkl_admin_pin');
    } catch {
      // ignore storage errors
    }
  };

  const handleChangePin = async (newPin: string): Promise<boolean> => {
    if (!isAdmin) return false;
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', 'pin_change'), {
        pin: adminPin,
        action: 'change_pin',
        roomId: 'kerala',
        targetId: 'settings',
        createdAt: serverTimestamp(),
      });
      batch.set(doc(db, 'adminConfig', 'settings'), {
        pin: newPin,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      setAdminPin(newPin);
      try {
        sessionStorage.setItem('dlkl_admin_pin', newPin);
      } catch {
        // ignore storage errors
      }
      return true;
    } catch {
      return false;
    }
  };

  const handleCopyMessage = async (msgId: string, body: string) => {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      // ignore clipboard restrictions
    }
    setCopiedMsgId(msgId);
    setTimeout(() => {
      setCopiedMsgId((prev) => (prev === msgId ? null : prev));
    }, 1800);
  };

  const handleShare = async (roomLabel?: string) => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const title = roomLabel ? `${roomLabel} – ${t.appName}` : t.appName;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          text: t.shareTextTemplate,
          url: shareUrl,
        });
        return;
      } catch {
        // user cancelled or share unavailable; fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleAddLeaderboardEntry = async (payload: {
    nickname: string;
    kerala: boolean;
    dear1pm: boolean;
    dear6pm: boolean;
    dear8pm: boolean;
  }) => {
    if (!isAdmin) return;
    const score =
      (payload.kerala ? 1 : 0) +
      (payload.dear1pm ? 1 : 0) +
      (payload.dear6pm ? 1 : 0) +
      (payload.dear8pm ? 1 : 0);

    try {
      const batch = writeBatch(db);
      const entryRef = doc(collection(db, 'community', 'global', 'leaderboard'));
      batch.set(doc(db, 'adminAudit', `lb_add_${entryRef.id}`), {
        pin: adminPin,
        action: 'leaderboard_write',
        roomId: 'kerala',
        targetId: entryRef.id,
        createdAt: serverTimestamp(),
      });
      batch.set(entryRef, {
        nickname: sanitizeNickname(payload.nickname),
        kerala: payload.kerala,
        dear1pm: payload.dear1pm,
        dear6pm: payload.dear6pm,
        dear8pm: payload.dear8pm,
        score,
        updatedBy: isValidNickname(nickname) ? sanitizeNickname(nickname) : t.adminTag,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'community/global/leaderboard');
    }
  };

  const handleUpdateLeaderboardEntry = async (
    entry: LeaderboardEntry,
    patch: Partial<Pick<LeaderboardEntry, 'nickname' | 'kerala' | 'dear1pm' | 'dear6pm' | 'dear8pm'>>,
  ) => {
    if (!isAdmin) return;
    const nextNick = patch.nickname !== undefined ? sanitizeNickname(patch.nickname) : entry.nickname;
    const kerala = patch.kerala !== undefined ? patch.kerala : entry.kerala;
    const dear1pm = patch.dear1pm !== undefined ? patch.dear1pm : entry.dear1pm;
    const dear6pm = patch.dear6pm !== undefined ? patch.dear6pm : entry.dear6pm;
    const dear8pm = patch.dear8pm !== undefined ? patch.dear8pm : entry.dear8pm;
    const score = (kerala ? 1 : 0) + (dear1pm ? 1 : 0) + (dear6pm ? 1 : 0) + (dear8pm ? 1 : 0);

    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `lb_upd_${entry.id}`), {
        pin: adminPin,
        action: 'leaderboard_write',
        roomId: 'kerala',
        targetId: entry.id,
        createdAt: serverTimestamp(),
      });
      batch.update(doc(db, 'community', 'global', 'leaderboard', entry.id), {
        nickname: nextNick,
        kerala,
        dear1pm,
        dear6pm,
        dear8pm,
        score,
        updatedBy: isValidNickname(nickname) ? sanitizeNickname(nickname) : t.adminTag,
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.UPDATE,
        `community/global/leaderboard/${entry.id}`,
      );
    }
  };

  const handleDeleteLeaderboardEntry = async (entryId: string) => {
    if (!isAdmin) return;
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `lb_del_${entryId}`), {
        pin: adminPin,
        action: 'leaderboard_delete',
        roomId: 'kerala',
        targetId: entryId,
        createdAt: serverTimestamp(),
      });
      batch.delete(doc(db, 'community', 'global', 'leaderboard', entryId));
      await batch.commit();
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `community/global/leaderboard/${entryId}`,
      );
    }
  };

  const handleMuteUser = async (payload: {
    nickname: string;
    clientId: string;
    reason: string;
  }) => {
    if (!isAdmin) return;
    const cleanNick = sanitizeNickname(payload.nickname);
    if (!isValidNickname(cleanNick)) return;
    const normNick = normalizeNickname(cleanNick);
    if (mutedUsers.some((m) => m.normalizedNickname === normNick)) return;

    try {
      const batch = writeBatch(db);
      const muteRef = doc(collection(db, 'community', 'global', 'mutedUsers'));
      batch.set(doc(db, 'adminAudit', `mute_${muteRef.id}`), {
        pin: adminPin,
        action: 'mute_user',
        roomId: 'kerala',
        targetId: muteRef.id,
        createdAt: serverTimestamp(),
      });
      batch.set(muteRef, {
        nickname: cleanNick,
        normalizedNickname: normNick,
        clientId: /^[a-zA-Z0-9_-]{8,64}$/.test(payload.clientId) ? payload.clientId : '',
        reason: sanitizeMuteReason(payload.reason),
        mutedBy: isValidNickname(nickname) ? sanitizeNickname(nickname) : t.adminTag,
        createdAt: serverTimestamp(),
      });
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'community/global/mutedUsers');
    }
  };

  const handleUnmuteUser = async (muteId: string) => {
    if (!isAdmin) return;
    try {
      const batch = writeBatch(db);
      batch.set(doc(db, 'adminAudit', `unmute_${muteId}`), {
        pin: adminPin,
        action: 'unmute_user',
        roomId: 'kerala',
        targetId: muteId,
        createdAt: serverTimestamp(),
      });
      batch.delete(doc(db, 'community', 'global', 'mutedUsers', muteId));
      await batch.commit();
    } catch (error) {
      handleFirestoreError(
        error,
        OperationType.DELETE,
        `community/global/mutedUsers/${muteId}`,
      );
    }
  };

  const handleClearRoomMessages = async (roomId: RoomId) => {
    if (!isAdmin) return;
    const path = `rooms/${roomId}/messages`;
    try {
      // Delete up to 200 messages per atomic batch (400 ops <= 500 Firestore batch limit)
      while (true) {
        const snap = await getDocs(query(collection(db, 'rooms', roomId, 'messages'), limit(200)));
        if (snap.empty) break;
        const batch = writeBatch(db);
        snap.docs.forEach((d) => {
          batch.set(doc(db, 'adminAudit', `del_${d.id}`), {
            pin: adminPin,
            action: 'delete',
            roomId,
            targetId: d.id,
            createdAt: serverTimestamp(),
          });
          batch.delete(d.ref);
        });
        await batch.commit();
        if (snap.size < 200) break;
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const formatTimestamp = (ts: ChatMessage['createdAt']) => {
    if (!ts || typeof ts.toDate !== 'function') return t.justNow;
    const date = ts.toDate();
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const hasCustomAnnouncement = Boolean(roomMeta?.announcement && roomMeta.announcement.trim().length > 0);
  const displayedBannerText = hasCustomAnnouncement
    ? roomMeta!.announcement
    : activeRoomInfo.defaultRule;

  const renderGroupMessageRow = (params: {
    id: string;
    senderName: string;
    senderClientId?: string;
    text: string;
    timeLabel: string;
    isOwn: boolean;
    isAdminSender: boolean;
    type?: 'text' | 'sticker';
    stickerId?: string;
    stickerCategory?: 'numbers' | 'winning' | 'guessing';
    stickerValue?: string;
    replyToId?: string;
    replyToNickname?: string;
    replyToText?: string;
  }) => {
    const {
      id,
      senderName,
      senderClientId,
      text,
      timeLabel,
      isOwn,
      isAdminSender,
      type,
      stickerId,
      stickerCategory,
      stickerValue,
      replyToId,
      replyToNickname,
      replyToText,
    } = params;
    const avatarClasses = getAvatarColorClass(senderName, isAdminSender);
    const initials = getInitials(senderName);
    const isHighlighted = highlightedMsgId === id;
    const isCopied = copiedMsgId === id;
    const sticker = resolveSticker({ stickerId, type, stickerCategory, stickerValue, text });
    const senderMuted = mutedUsers.some(
      (m) =>
        m.normalizedNickname === normalizeNickname(senderName) ||
        (senderClientId && m.clientId === senderClientId),
    );

    return (
      <div
        key={id}
        data-msg-id={id}
        className={`flex items-start gap-1.5 rounded-xl transition-all duration-300 ${
          isOwn ? 'flex-row-reverse' : 'flex-row'
        } ${isHighlighted ? 'ring-2 ring-amber-400 bg-amber-50/75 p-1 -m-1' : ''}`}
      >
        {/* Compact Member Avatar Badge */}
        <div
          aria-hidden="true"
          className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
            isOwn
              ? `${activeRoomInfo.bubbleBgClass} border-white/60`
              : avatarClasses
          }`}
        >
          {initials}
        </div>

        <div className={`flex flex-col min-w-0 max-w-[88%] sm:max-w-[78%] ${isOwn ? 'items-end' : 'items-start'}`}>
          {sticker ? (
            /* Floating True Visual Sticker Message (no speech bubble box or text clutter) */
            <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
              <div className={`flex flex-wrap items-center gap-1.5 text-[10px] leading-none mb-0.5 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}>
                <span className="font-bold text-slate-900 truncate max-w-[100px] sm:max-w-[170px]">
                  {senderName}
                  {isOwn ? ` (${t.youLabel})` : ''}
                </span>
                {isAdminSender && (
                  <span
                    title={t.adminTag}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[10px] font-extrabold tracking-wide shrink-0 shadow-2xs"
                  >
                    <ShieldCheck className="w-2.5 h-2.5 shrink-0" />
                    <span>Admin</span>
                  </span>
                )}
                {senderMuted && !isAdminSender && (
                  <span className="px-1 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-bold shrink-0">
                    {t.mutedBadge}
                  </span>
                )}
                <span className="font-mono-tabular text-slate-400 shrink-0">{timeLabel}</span>
                <button
                  type="button"
                  onClick={() =>
                    handleStartReply({
                      id,
                      nickname: senderName,
                      text: sticker.label,
                    })
                  }
                  className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 cursor-pointer transition-colors"
                  aria-label={`${t.replyBtn}: ${senderName}`}
                >
                  <CornerUpLeft className="w-2.5 h-2.5" />
                  <span>{t.replyBtn}</span>
                </button>
              </div>

              {replyToId && replyToNickname && replyToText && (
                <button
                  type="button"
                  onClick={() => handleScrollToMessage(replyToId)}
                  className="max-w-full text-left rounded-lg px-2 py-1 mb-0.5 text-[11px] leading-tight bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer block shadow-2xs"
                >
                  <div className="flex items-center gap-1 font-bold text-[10px]">
                    <CornerUpLeft className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{replyToNickname}</span>
                  </div>
                  <p className="line-clamp-1 text-[10px] text-slate-600">{replyToText}</p>
                </button>
              )}

              <StickerMessageCard sticker={sticker} />
            </div>
          ) : (
            /* Standard Compact Text Message Bubble */
            <div
              className={`py-1.5 px-2.5 rounded-xl text-[12.5px] sm:text-[13px] leading-snug break-words whitespace-pre-wrap shadow-xs ${
                isOwn
                  ? `${activeRoomInfo.bubbleBgClass} rounded-tr-xs`
                  : isAdminSender
                  ? 'bg-amber-50 border border-amber-300 text-slate-900 rounded-tl-xs'
                  : 'bg-white border border-slate-200 text-slate-900 rounded-tl-xs'
              }`}
            >
              {/* Single Compact Header Row: Nickname, Admin Badge, Timestamp, Copy, Reply */}
              <div className="flex items-center justify-between gap-2 mb-0.5 text-[10px] leading-none">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`font-bold truncate max-w-[92px] sm:max-w-[170px] ${
                      isOwn ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {senderName}
                    {isOwn ? ` (${t.youLabel})` : ''}
                  </span>
                  {isAdminSender && (
                    <span
                      title={t.adminTag}
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[10px] font-extrabold tracking-wide shrink-0 shadow-2xs"
                    >
                      <ShieldCheck className="w-2.5 h-2.5 shrink-0" />
                      <span>Admin</span>
                    </span>
                  )}
                  {senderMuted && !isAdminSender && (
                    <span className="px-1 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-bold shrink-0">
                      {t.mutedBadge}
                    </span>
                  )}
                  <span
                    className={`font-mono-tabular shrink-0 ${
                      isOwn ? 'text-white/75' : 'text-slate-400'
                    }`}
                  >
                    {timeLabel}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyMessage(id, text)}
                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors ${
                      isOwn
                        ? 'bg-white/15 text-white hover:bg-white/25'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                    aria-label={`${t.copyMsgBtn}: ${senderName}`}
                    title={t.copyMsgBtn}
                  >
                    {isCopied ? (
                      <Check className="w-2.5 h-2.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-2.5 h-2.5" />
                    )}
                    <span className="hidden sm:inline">
                      {isCopied ? t.copiedShortMsg : t.copyMsgBtn}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleStartReply({
                        id,
                        nickname: senderName,
                        text,
                      })
                    }
                    className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold cursor-pointer transition-colors ${
                      isOwn
                        ? 'bg-white/15 text-white hover:bg-white/25'
                        : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                    }`}
                    aria-label={`${t.replyBtn}: ${senderName}`}
                  >
                    <CornerUpLeft className="w-2.5 h-2.5" />
                    <span>{t.replyBtn}</span>
                  </button>
                </div>
              </div>

              {replyToId && replyToNickname && replyToText && (
                <button
                  type="button"
                  onClick={() => handleScrollToMessage(replyToId)}
                  className={`w-full text-left rounded-lg px-2 py-1 mb-1 text-[11px] leading-tight transition-colors cursor-pointer block ${
                    isOwn
                      ? 'bg-white/15 border border-white/20 text-white hover:bg-white/25'
                      : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200/70'
                  }`}
                >
                  <div className="flex items-center gap-1 font-bold text-[10px]">
                    <CornerUpLeft className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate">{replyToNickname}</span>
                  </div>
                  <p className={`line-clamp-1 text-[10px] ${isOwn ? 'text-white/90' : 'text-slate-600'}`}>
                    {replyToText}
                  </p>
                </button>
              )}
              <span>{text}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  if (isAdminRoute) {
    return (
      <AdminPanelView
        lang={lang}
        activeRoom={activeRoom}
        roomMeta={roomMeta}
        messages={visibleMessages}
        loadingMessages={loadingMessages}
        polls={polls}
        leaderboard={leaderboard}
        loadingLeaderboard={loadingLeaderboard}
        mutedUsers={mutedUsers}
        isAdmin={isAdmin}
        t={t}
        onSelectRoom={setActiveRoom}
        onBackToWebsite={handleExitAdminRoute}
        onVerifyPin={handleVerifyPin}
        onLockAdmin={handleLockAdmin}
        onChangePin={handleChangePin}
        onSaveAnnouncement={handleSaveAnnouncement}
        onPinMessage={handlePinMessage}
        onDeleteMessage={handleDeleteMessage}
        onSendAdminMessage={handleAdminSendMessage}
        onCreatePoll={handleCreatePoll}
        onDeletePoll={handleDeletePoll}
        onAddLeaderboardEntry={handleAddLeaderboardEntry}
        onUpdateLeaderboardEntry={handleUpdateLeaderboardEntry}
        onDeleteLeaderboardEntry={handleDeleteLeaderboardEntry}
        onMuteUser={handleMuteUser}
        onUnmuteUser={handleUnmuteUser}
        onClearRoomMessages={handleClearRoomMessages}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* VIEW 1: ROYAL INDIGO & TEAL ROOMS LOBBY */}
      {view === 'lobby' && (
        <div className="min-h-screen flex flex-col">
          {/* Top Bar */}
          <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
            <div className="max-w-6xl mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
              <div
                onClick={handleDiscreetLogoTap}
                className="flex items-center gap-2 min-w-0 select-none"
              >
                <BrandLogo size="sm" />
                <span className="text-sm sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap truncate">
                  <span className="sm:hidden">{t.appShortTitle}</span>
                  <span className="hidden sm:inline">{t.appName}</span>
                </span>
              </div>

              {/* Right Actions: Compact Single "Language" Dropdown + Leaderboard + Share + Settings */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <div className="relative shrink-0" ref={langMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsLangMenuOpen((prev) => !prev)}
                    aria-haspopup="menu"
                    aria-expanded={isLangMenuOpen}
                    aria-label="Language"
                    className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                    <span>Language</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isLangMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isLangMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Language"
                      className="absolute right-0 mt-1.5 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50"
                    >
                      {LANG_OPTIONS.map((opt) => {
                        const active = lang === opt.code;
                        return (
                          <button
                            key={opt.code}
                            type="button"
                            role="menuitemradio"
                            aria-checked={active}
                            onClick={() => {
                              setLang(opt.code);
                              setIsLangMenuOpen(false);
                            }}
                            className={`w-full min-h-[40px] px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              active
                                ? 'bg-indigo-50 text-indigo-800 font-bold'
                                : 'text-slate-700 hover:bg-slate-50 font-medium'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {active && <Check className="w-4 h-4 text-indigo-700 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setLobbyTab(lobbyTab === 'leaderboard' ? 'rooms' : 'leaderboard')}
                  className={`min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                    lobbyTab === 'leaderboard'
                      ? 'bg-amber-300 border-amber-400 text-amber-950 shadow-xs'
                      : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                  }`}
                  aria-label={t.leaderboardBtn}
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="hidden md:inline">{t.leaderboardBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShare()}
                  className="min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={t.shareSiteBtn}
                  title={t.shareSiteBtn}
                >
                  {shareCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5 text-indigo-700 shrink-0" />
                  )}
                  <span className="hidden lg:inline">
                    {shareCopied ? t.shareCopiedMsg : t.shareSiteBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(true)}
                  className="min-h-[38px] px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
                >
                  <Settings className="w-4 h-4 text-slate-600 shrink-0" />
                  <span className="hidden sm:inline">{t.settingsBtn}</span>
                </button>
              </div>
            </div>
          </header>

          {/* Lobby Main Content */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7 space-y-6">
            {/* Hero Welcome Banner */}
            <section className="rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-800 to-teal-700 text-white p-5 sm:p-7 shadow-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-3.5 sm:gap-4 max-w-2xl">
                  <BrandLogo size="lg" className="mt-0.5 sm:mt-0" />
                  <div className="space-y-1.5 min-w-0">
                    <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-balance">
                      {t.lobbyHeroTitle}
                    </h1>
                    <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
                      {t.lobbyHeroSubtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsNicknameModalOpen(true)}
                    className="min-h-[42px] px-4 py-2 rounded-2xl bg-amber-300 text-amber-950 hover:bg-amber-200 text-sm font-bold shadow-sm inline-flex items-center gap-2 transition-transform active:scale-[0.98] cursor-pointer whitespace-nowrap"
                  >
                    <User className="w-4 h-4" />
                    <span>{nickname ? `${t.nicknameLabel}: ${nickname}` : t.setNicknameBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddToHomeOpen(true)}
                    className="min-h-[42px] px-4 py-2 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>{t.addToHomeBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShare()}
                    className="min-h-[42px] px-4 py-2 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {shareCopied ? (
                      <Check className="w-4 h-4 text-amber-300" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                    <span>{shareCopied ? t.shareCopiedMsg : t.shareSiteBtn}</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Primary Home Switcher Tabs: 4 Rooms vs 4-Time Leaderboard */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="inline-flex items-center p-1 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <button
                  type="button"
                  onClick={() => setLobbyTab('rooms')}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                    lobbyTab === 'rooms'
                      ? 'bg-gradient-to-r from-indigo-700 to-teal-700 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.roomsTabBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLobbyTab('leaderboard')}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                    lobbyTab === 'leaderboard'
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-amber-950 shadow-xs'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  <Trophy className="w-4 h-4" />
                  <span>{t.leaderboardBtn}</span>
                  {leaderboard.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-black/10 text-[10px] font-mono-tabular">
                      {leaderboard.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {lobbyTab === 'leaderboard' ? (
              <LeaderboardView
                entries={leaderboard}
                loading={loadingLeaderboard}
                isAdmin={false}
                t={t}
                onAddEntry={handleAddLeaderboardEntry}
                onUpdateEntry={handleUpdateLeaderboardEntry}
                onDeleteEntry={handleDeleteLeaderboardEntry}
              />
            ) : (
              /* 4 Room Cards */
              <section aria-label={t.roomsHeading} className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {t.roomsHeading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {ROOM_ORDER.map((roomId) => {
                    const info = t.rooms[roomId];
                    const count = info.activeCount + (isValidNickname(nickname) ? 1 : 0);
                    const preview = info.starterMessages[0];
                    const isKeralaRec = lang === 'ml' && roomId === 'kerala';
                    const isDearRec = (lang === 'bn' || lang === 'ta') && roomId !== 'kerala';
                    const isRecommended = isKeralaRec || isDearRec;

                    return (
                      <div
                        key={roomId}
                        onClick={() => handleEnterRoom(roomId)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleEnterRoom(roomId);
                          }
                        }}
                        className={`group bg-white rounded-3xl overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-600 ${
                          isKeralaRec
                            ? 'border-2 border-teal-500 ring-2 ring-teal-400/35 shadow-md'
                            : isDearRec
                            ? 'border-2 border-amber-400 ring-2 ring-amber-300/40 shadow-md'
                            : 'border border-slate-200 shadow-xs'
                        }`}
                      >
                        {/* Bold High-Impact White Banner Header with Custom Kerala Palm / Dear Star Artwork */}
                        <div className={`relative overflow-hidden bg-gradient-to-br ${info.gradientClass} px-4 pt-9 pb-5 text-white text-center flex flex-col items-center justify-center`}>
                          <RoomBannerBackdrop roomId={roomId} />
                          {isRecommended && (
                            <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-extrabold shadow-xs whitespace-nowrap max-w-[62%] truncate">
                              <Star className="w-2.5 h-2.5 fill-amber-950 shrink-0" />
                              <span className="truncate">
                                {isKeralaRec ? t.recommendedKeralaBadge : t.recommendedDearBadge}
                              </span>
                            </span>
                          )}
                          <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[11px] font-semibold font-mono-tabular whitespace-nowrap">
                            {count} {t.onlineLabel}
                          </span>
                          <div className="relative z-10 flex items-center justify-center gap-2">
                            <RoomBannerBadgeIcon roomId={roomId} />
                            <h3 className="text-2xl sm:text-3xl lg:text-2xl xl:text-3xl font-extrabold uppercase tracking-tight leading-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.28)]">
                              {ROOM_BANNER_TITLES[roomId]}
                            </h3>
                          </div>
                          <div className="relative z-10 mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold text-white/95 font-mono-tabular">
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              {lang === 'en' ? info.drawLabel : `${info.name} · ${info.drawLabel}`}
                            </span>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                          <div className="space-y-2.5">
                            <p className="text-xs font-medium text-slate-600">
                              {info.groupSubtitle}
                            </p>
                            {preview && (
                              <div className={`p-2.5 rounded-2xl border text-xs ${info.softBgClass}`}>
                                <span className={`font-semibold ${info.accentTextClass}`}>
                                  {preview.nickname}:{' '}
                                </span>
                                <span className="text-slate-700 line-clamp-2">{preview.text}</span>
                              </div>
                            )}
                          </div>

                          <div
                            className={`min-h-[42px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all ${info.bubbleBgClass}`}
                          >
                            <MessageSquare className="w-4 h-4" />
                            <span>{t.enterGroupBtn}</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Clean Daily Schedule / Draw Timings Card (1 PM, 3 PM, 6 PM, 8 PM IST) */}
            <section
              aria-label={t.scheduleCardTitle}
              className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Clock className="w-4 h-4 text-indigo-700 shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {t.scheduleCardTitle}
                  </h3>
                </div>
                <span className="text-xs text-slate-500">{t.scheduleCardSubtitle}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {(['dear_1pm', 'kerala', 'dear_6pm', 'dear_8pm'] as RoomId[]).map((rid) => {
                  const r = t.rooms[rid];
                  const timeText =
                    rid === 'dear_1pm'
                      ? '1:00 PM'
                      : rid === 'kerala'
                      ? '3:00 PM'
                      : rid === 'dear_6pm'
                      ? '6:00 PM'
                      : '8:00 PM';
                  return (
                    <button
                      key={rid}
                      type="button"
                      onClick={() => handleEnterRoom(rid)}
                      className={`text-left rounded-xl border p-3 transition-all hover:shadow-xs cursor-pointer flex items-center justify-between gap-2 ${r.softBgClass}`}
                    >
                      <div className="min-w-0">
                        <div className={`text-xs font-extrabold font-mono-tabular ${r.accentTextClass}`}>
                          {timeText} IST
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 truncate mt-0.5">
                          {r.name}
                        </div>
                        <div className="text-[11px] text-slate-600 truncate">{r.drawLabel}</div>
                      </div>
                      <span className="text-[11px] font-bold text-indigo-700 shrink-0">
                        {t.scheduleOpenRoomHint} →
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Guidelines + Legal Disclaimer */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
                <h3 className="text-sm font-bold text-slate-900 mb-2.5">
                  {t.communityRulesTitle}
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                  <li>1. {t.ruleNoLinks}</li>
                  <li>2. {t.ruleRespectful}</li>
                  <li>3. {t.ruleEntertainment}</li>
                </ul>
              </div>

              <footer className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs sm:text-sm text-slate-600 leading-relaxed flex flex-col justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                    {t.footerDisclaimerTitle}
                  </h3>
                  <p>{t.footerDisclaimerText}</p>
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleOpenAdminRoute}
                    aria-label={t.adminPanelTitle}
                    className={`inline-flex items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      isAdmin
                        ? 'px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 font-bold'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Lock className="w-3 h-3" />
                    <span>{isAdmin ? 'Admin Mode' : 'Admin'}</span>
                  </button>
                </div>
              </footer>
            </section>

            {/* Collapsible SEO, Community Info & FAQ Section */}
            <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <button
                type="button"
                onClick={() => setSeoExpanded((prev) => !prev)}
                aria-expanded={seoExpanded}
                className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{t.seoInfoTitle}</h3>
                  <p className="text-xs text-slate-500 truncate">{t.seoInfoSubtitle}</p>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                    seoExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {seoExpanded && (
                <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-slate-100 space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-800">{t.seoInfoRoomsTitle}</h4>
                      <p>{t.seoInfoRoomsBody}</p>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-slate-800">{t.seoInfoRulesTitle}</h4>
                      <p>{t.seoInfoRulesBody}</p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <h4 className="font-bold text-slate-900">{t.seoFaqTitle}</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                        <div className="font-bold text-slate-800">{t.seoFaq1Q}</div>
                        <p className="text-xs text-slate-600">{t.seoFaq1A}</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                        <div className="font-bold text-slate-800">{t.seoFaq2Q}</div>
                        <p className="text-xs text-slate-600">{t.seoFaq2A}</p>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                        <div className="font-bold text-slate-800">{t.seoFaq3Q}</div>
                        <p className="text-xs text-slate-600">{t.seoFaq3A}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </main>
        </div>
      )}

      {/* VIEW 2: FULL-SCREEN GROUP CHAT VIEW */}
      {view === 'room' && (
        <div className="fixed inset-0 z-30 flex flex-col bg-slate-50">
          {/* Full-Screen Group Top Bar */}
          <header
            className={`shrink-0 bg-gradient-to-r ${activeRoomInfo.gradientClass} text-white shadow-sm`}
          >
            <div className="max-w-5xl mx-auto px-2.5 sm:px-5 h-14 flex items-center justify-between gap-2 sm:gap-4">
              {/* Left: Clear Back Button + Group Identity */}
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setView('lobby')}
                  className="min-h-[38px] px-2.5 sm:px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{t.backBtn}</span>
                </button>

                <div className="hidden sm:flex w-9 h-9 rounded-xl bg-white/20 backdrop-blur-sm items-center justify-center shrink-0">
                  <Users className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h1 className="text-sm sm:text-base font-bold truncate">
                      {activeRoomInfo.name}
                    </h1>
                    <span className="px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-sm text-[10px] font-semibold font-mono-tabular whitespace-nowrap shrink-0">
                      {activeMembersCount} {t.onlineLabel}
                    </span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-white/90 truncate">
                    {activeRoomInfo.drawLabel} · {activeRoomInfo.groupSubtitle}
                  </p>
                </div>
              </div>

              {/* Right: Admin Mode Chip (only when Admin unlocked) + Leaderboard + Share Room + Nickname + User Settings */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={handleOpenAdminRoute}
                    aria-label={t.adminPanelTitle}
                    title={t.adminPanelTitle}
                    className="min-h-[36px] px-2 sm:px-2.5 py-1 rounded-xl bg-amber-300 hover:bg-amber-200 text-amber-950 text-xs font-extrabold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Admin</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setView('lobby');
                    setLobbyTab('leaderboard');
                  }}
                  aria-label={t.leaderboardBtn}
                  title={t.leaderboardBtn}
                  className="min-h-[36px] px-2 sm:px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Trophy className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span className="hidden lg:inline">{t.leaderboardBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleShare(activeRoomInfo.name)}
                  aria-label={t.shareRoomBtn}
                  title={t.shareRoomBtn}
                  className="min-h-[36px] px-2 sm:px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {shareCopied ? (
                    <Check className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span className="hidden lg:inline">
                    {shareCopied ? t.shareCopiedMsg : t.shareRoomBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsNicknameModalOpen(true)}
                  className="min-h-[36px] px-2 sm:px-3 py-1 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span className="max-w-[56px] sm:max-w-[100px] truncate">
                    {nickname || (isAdmin ? 'Admin' : t.setNicknameBtn)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(true)}
                  aria-label={t.settingsBtn}
                  className="min-h-[36px] px-2 sm:px-3 py-1 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap bg-white text-slate-900 hover:bg-slate-100"
                >
                  <Settings className="w-4 h-4 shrink-0" />
                  <span className="hidden md:inline">{t.settingsBtn}</span>
                </button>
              </div>
            </div>
          </header>

          {/* Compact Pinned Announcement Strip */}
          <div className="shrink-0 bg-amber-50 border-b border-amber-200 px-3 sm:px-5 py-1.5">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Pin className="w-3 h-3 text-amber-700 shrink-0" />
                  <span className="text-[11px] font-bold text-amber-900 truncate">
                    {t.pinnedBannerTitle}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-amber-100/80 text-[10px] font-medium text-amber-800 whitespace-nowrap">
                    <Clock className="w-2.5 h-2.5 shrink-0" />
                    <span className="truncate max-w-[165px] sm:max-w-none">{t.dailyResetNote}</span>
                  </span>
                </div>
              </div>

              <p className="mt-0.5 text-[11px] text-amber-950 leading-snug line-clamp-1 sm:line-clamp-2">
                {displayedBannerText}
                {hasCustomAnnouncement && roomMeta?.announcementBy && (
                  <span className="ml-1.5 text-[10px] text-amber-700">
                    ({t.pinnedByLabel}: {roomMeta.announcementBy})
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Compact In-Room Search / Filter Strip */}
          <div className="shrink-0 bg-white border-b border-slate-200 px-2.5 sm:px-5 py-1.5">
            <div className="max-w-5xl mx-auto flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full h-8 pl-8 pr-8 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={t.clearSearchLabel}
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {normalizedSearch && (
                <span className="text-[11px] font-bold font-mono-tabular text-indigo-700 whitespace-nowrap shrink-0">
                  {filteredVisibleMessages.length + filteredStarterMessages.length}
                </span>
              )}
            </div>
          </div>

          {isOffline && (
            <div className="shrink-0 bg-rose-50 border-b border-rose-200 px-4 py-1.5 text-xs font-medium text-rose-800 flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{t.offlineWarning}</span>
            </div>
          )}

          {/* Full-Height Scrollable Compact Group Feed */}
          <div className="relative flex-1 min-h-0 flex flex-col">
            <div
              ref={feedScrollRef}
              onScroll={handleFeedScroll}
              className="flex-1 overflow-y-auto chat-scroll"
            >
              <div className="max-w-5xl mx-auto px-2.5 sm:px-5 py-2 sm:py-3 space-y-1.5">
                {/* Live Group Polls Section */}
                {polls.length > 0 && (
                  <div className="space-y-2 pb-1">
                    {polls.map((poll) => (
                      <PollCard
                        key={poll.id}
                        poll={poll}
                        selectedOptionIndex={
                          typeof userVotes[poll.id] === 'number' ? userVotes[poll.id] : null
                        }
                        isAdmin={false}
                        voting={votingPollId === poll.id}
                        deleting={deletingPollId === poll.id}
                        t={t}
                        roomInfo={activeRoomInfo}
                        onVote={handleVotePoll}
                        onDelete={handleDeletePoll}
                      />
                    ))}
                  </div>
                )}

                {normalizedSearch &&
                filteredStarterMessages.length === 0 &&
                filteredVisibleMessages.length === 0 ? (
                  <div className="py-8 text-center space-y-2">
                    <p className="text-xs font-semibold text-slate-700">{t.searchNoResultsMsg}</p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                    >
                      {t.clearSearchLabel}
                    </button>
                  </div>
                ) : (
                  <>
                    {filteredStarterMessages.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 py-0.5 text-[10px] font-semibold text-slate-400">
                          <div className="flex-1 h-px bg-slate-200" />
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                            {t.starterDividerLabel}
                          </span>
                          <div className="flex-1 h-px bg-slate-200" />
                        </div>
                        {filteredStarterMessages.map((starter) =>
                          renderGroupMessageRow({
                            id: starter.id,
                            senderName: starter.nickname,
                            text: starter.text,
                            timeLabel: starter.time,
                            isOwn: false,
                            isAdminSender: Boolean(starter.isAdmin),
                          }),
                        )}
                      </div>
                    )}

                    {loadingMessages ? (
                      <div className="py-3 text-center text-xs text-slate-500">
                        {t.loadingMessages}
                      </div>
                    ) : visibleMessages.length === 0 ? (
                      <div className="py-2 text-center">
                        <p className="text-xs font-semibold text-slate-700">{t.emptyChatTitle}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">{t.emptyChatSubtitle}</p>
                      </div>
                    ) : filteredVisibleMessages.length > 0 ? (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2 py-0.5 text-[10px] font-semibold">
                          <div className="flex-1 h-px bg-slate-200" />
                          <span className={`px-2 py-0.5 rounded-full border ${activeRoomInfo.softBgClass} ${activeRoomInfo.accentTextClass}`}>
                            {t.liveDividerLabel}
                          </span>
                          <div className="flex-1 h-px bg-slate-200" />
                        </div>
                        {filteredVisibleMessages.map((msg) =>
                          renderGroupMessageRow({
                            id: msg.id,
                            senderName: msg.nickname,
                            senderClientId: msg.clientId,
                            text: msg.text,
                            timeLabel: formatTimestamp(msg.createdAt),
                            isOwn: msg.clientId === clientId,
                            isAdminSender: msg.isAdmin,
                            type: msg.type,
                            stickerId: msg.stickerId,
                            stickerCategory: msg.stickerCategory,
                            stickerValue: msg.stickerValue,
                            replyToId: msg.replyToId,
                            replyToNickname: msg.replyToNickname,
                            replyToText: msg.replyToText,
                          }),
                        )}
                      </div>
                    ) : null}
                  </>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Floating Jump to Latest Button when scrolled up */}
            {!isNearBottom && (
              <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center z-20 px-4">
                <button
                  type="button"
                  onClick={handleJumpToLatest}
                  className="pointer-events-auto min-h-[34px] px-3.5 py-1.5 rounded-full bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-bold shadow-lg border border-white/20 inline-flex items-center gap-1.5 transition-all active:scale-[0.97] cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>{t.jumpToLatestBtn}</span>
                  {newMessagesWhileAway > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-extrabold font-mono-tabular">
                      +{newMessagesWhileAway} {t.newMessagesBadge}
                    </span>
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Pinned Bottom Composer Dock */}
          <form
            onSubmit={handleSendMessage}
            className="shrink-0 bg-white border-t border-slate-200 px-2.5 sm:px-5 py-1.5 sm:py-2"
          >
            <div className="max-w-5xl mx-auto space-y-1.5">
              {/* Reply Quote Preview Bar */}
              {replyTarget && (
                <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-indigo-800">
                      <CornerUpLeft className="w-3 h-3 shrink-0" />
                      <span className="truncate">
                        {t.replyingToLabel} {replyTarget.nickname}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 truncate">{replyTarget.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReplyTarget(null)}
                    aria-label={t.cancelReplyLabel}
                    className="min-h-[28px] min-w-[28px] rounded-lg bg-white border border-indigo-200 text-slate-600 hover:text-slate-900 flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Quick Guess Tap Chips */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 chat-scroll">
                {t.quickHelpers.map((helper) => (
                  <button
                    key={helper.label}
                    type="button"
                    onClick={() => handleQuickInsert(helper.insertText)}
                    className={`min-h-[28px] px-2.5 py-0.5 rounded-full border text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${activeRoomInfo.softBgClass} ${activeRoomInfo.accentTextClass}`}
                  >
                    {helper.label}
                  </button>
                ))}
              </div>

              <StickerPicker
                isOpen={isStickerOpen && !isUserMuted}
                disabled={sending || isUserMuted}
                cooldownLeft={!isAdmin ? cooldownLeft : 0}
                t={t}
                onSelectSticker={handleSendSticker}
                onClose={() => setIsStickerOpen(false)}
              />

              {isUserMuted && (
                <div
                  role="alert"
                  className="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] font-semibold text-rose-800 flex items-center gap-2 shadow-xs"
                >
                  <Ban className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                  <span>{t.mutedUserError}</span>
                </div>
              )}

              {composerError && !isUserMuted && (
                <div
                  role="alert"
                  className="px-3 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] font-semibold text-rose-800 flex items-center justify-between gap-2 shadow-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-rose-600" />
                    <span>{composerError}</span>
                  </div>
                  {retryableNetworkError && (
                    <button
                      type="button"
                      disabled={sending}
                      onClick={() => {
                        if (pendingStickerRetry) {
                          void handleSendSticker(pendingStickerRetry);
                        } else {
                          void sendTextMessage();
                        }
                      }}
                      className="min-h-[28px] px-2.5 py-1 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer disabled:opacity-50"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>{t.retryBtn}</span>
                    </button>
                  )}
                </div>
              )}

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  disabled={isUserMuted}
                  onClick={() => setIsStickerOpen((prev) => !prev)}
                  aria-expanded={isStickerOpen}
                  className={`min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap transition-colors cursor-pointer disabled:opacity-50 ${
                    isStickerOpen
                      ? 'bg-indigo-700 border-indigo-700 text-white shadow-xs'
                      : 'bg-amber-50 border-amber-300 text-amber-950 hover:bg-amber-100'
                  }`}
                >
                  <Smile className="w-4 h-4 shrink-0" />
                  <span>{t.stickersBtn}</span>
                </button>
                <input
                  ref={composerInputRef}
                  type="text"
                  value={draftMessage}
                  disabled={isUserMuted}
                  onChange={(e) => {
                    setDraftMessage(e.target.value);
                    if (composerError) {
                      setComposerError('');
                      setRetryableNetworkError(false);
                    }
                  }}
                  onFocus={() => {
                    if (!isAdmin && !isValidNickname(nickname)) {
                      setIsNicknameModalOpen(true);
                    }
                  }}
                  maxLength={LIMITS.MESSAGE_MAX}
                  placeholder={
                    isUserMuted
                      ? t.mutedUserError
                      : isAdmin || isValidNickname(nickname)
                      ? t.messagePlaceholder
                      : t.setNicknameFirstHint
                  }
                  className="min-w-0 flex-1 min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-300 text-[13px] text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:border-indigo-700 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={sending || isUserMuted || (!isAdmin && cooldownLeft > 0)}
                  className={`min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold shadow-sm hover:opacity-95 disabled:opacity-60 transition-all active:scale-[0.98] inline-flex items-center justify-center gap-1.5 shrink-0 whitespace-nowrap cursor-pointer ${activeRoomInfo.bubbleBgClass}`}
                >
                  {sending ? (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                  ) : (
                    <Send className="w-4 h-4 shrink-0" />
                  )}
                  <span
                    className={
                      sending
                        ? ''
                        : !isAdmin && cooldownLeft > 0
                        ? 'font-mono-tabular'
                        : 'hidden sm:inline'
                    }
                  >
                    {sending
                      ? t.sendingBtn
                      : !isAdmin && cooldownLeft > 0
                      ? `${cooldownLeft}s`
                      : t.sendBtn}
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Quick Nickname Modal (when tapping nickname pill directly) */}
      <NicknameModal
        isOpen={isNicknameModalOpen}
        currentNickname={nickname}
        t={t}
        onClose={() => setIsNicknameModalOpen(false)}
        onSave={handleSaveNickname}
      />

      {/* Mobile Add to Home Screen Guide Modal */}
      <AddToHomeModal
        isOpen={isAddToHomeOpen}
        t={t}
        onClose={() => setIsAddToHomeOpen(false)}
      />

      {/* VIEW 3: USER SETTINGS VIEW */}
      <SettingsView
        isOpen={isSettingsOpen}
        lang={lang}
        nickname={nickname}
        t={t}
        onChangeLang={setLang}
        onSaveNickname={handleSaveNickname}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ChatApp />
    </ErrorBoundary>
  );
}
