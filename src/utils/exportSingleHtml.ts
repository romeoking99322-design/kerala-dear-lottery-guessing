import { exportedFirebaseConfig } from '../firebase';
import { TRANSLATIONS } from '../i18n';
import type { Language } from '../types';
import { EXTERNAL_URL_REGEX, LIMITS, PHONE_NUMBER_REGEX, PROFANITY_REGEX } from './spamFilter';
import {
  ALL_STICKERS,
  GUESSING_STICKERS,
  NUMBER_STICKERS,
  WINNING_STICKERS,
} from './stickers';

/**
 * Generates a 100% self-contained single-file index.html pre-wired to
 * the provisioned Firebase Firestore database, Tailwind CSS CDN, React 18 ESM,
 * Royal Indigo & Deep Teal/Emerald + Amber/Gold UI, full-screen active group view,
 * full-screen user settings view, 4-Time Guessing Leaderboard, Rich Stickers Picker,
 * Reply to Messages, Live Group Polls, Jump to Latest, Copy Guess, Share, SEO info,
 * multilingual UI (English, বাংলা, മലയാളം, தமிழ்), strict URL/phone/profanity/cooldown blocking,
 * and discreet hash-route Admin Panel (#admin / #admin-panel).
 */
export function buildStandaloneHtml(initialLang: Language = 'en'): string {
  const safeConfigJson = JSON.stringify(
    {
      apiKey: exportedFirebaseConfig.apiKey,
      authDomain: exportedFirebaseConfig.authDomain,
      projectId: exportedFirebaseConfig.projectId,
      storageBucket: exportedFirebaseConfig.storageBucket,
      messagingSenderId: exportedFirebaseConfig.messagingSenderId,
      appId: exportedFirebaseConfig.appId,
      firestoreDatabaseId: exportedFirebaseConfig.firestoreDatabaseId,
    },
    null,
    2,
  );

  const safeTranslationsJson = JSON.stringify(TRANSLATIONS);
  const safeStickersJson = JSON.stringify({
    numbers: NUMBER_STICKERS,
    winning: WINNING_STICKERS,
    guessing: GUESSING_STICKERS,
    all: ALL_STICKERS,
  });
  const closeScript = '</scr' + 'ipt>';

  return `<!doctype html>
<html lang="${initialLang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>Dear Lottery &amp; Kerala Lottery Guessing – Live Forum</title>
    <meta name="description" content="Join Dear Lottery & Kerala Lottery Guessing community chat in English, Bengali (ডিয়ার লটারি গেসিং), Malayalam (കേരള ലോട്ടറി ഗെസ്സിംഗ്), and Tamil (டியர் லாட்டரி கெஸ்ஸிங்) for 1 PM, 6 PM & 8 PM discussions." />
    <meta name="keywords" content="Kerala Lottery Guessing, Dear Lottery Guessing, Dear Lottery 1 PM, Dear Lottery 6 PM, Dear Lottery 8 PM, കേരള ലോട്ടറി ഗെസ്സിംഗ്, কেরালা লটারি গেসিং, ডিয়ার লটারি গেসিং, கேரளா லாட்டரி கெஸ்ஸிங், டியர் லாட்டரி கெஸ்ஸிங்" />
    <meta name="description" lang="bn" content="ডিয়ার লটারি গেসিং ও কেরালা লটারি লাইভ কমিউনিটি চ্যাট – ১টা, ৬টা এবং ৮টার আলোচনার জন্য।" />
    <meta name="description" lang="ml" content="കേരള ലോട്ടറി ഗെസ്സിംഗ് & ഡിയർ ലോട്ടറി ലൈവ് ചർച്ച – 1 PM, 6 PM, 8 PM." />
    <meta name="description" lang="ta" content="கேரளா லாட்டரி கெஸ்ஸிங் & டியர் லாட்டரி நேரலை சமூக விவாதம் – 1 PM, 6 PM, 8 PM." />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Dear Lottery & Kerala Lottery Guessing – Live Community Forum" />
    <meta property="og:description" content="Real-time community discussion for Kerala Lottery and Dear Lottery 1 PM, 6 PM, and 8 PM draws in English, বাংলা, മലയാളം, and தமிழ்." />
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64' fill='none'%3E%3Cdefs%3E%3ClinearGradient id='klBg' x1='4' y1='4' x2='60' y2='60' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0%25' stop-color='%23312e81'/%3E%3Cstop offset='55%25' stop-color='%231e3a8a'/%3E%3Cstop offset='100%25' stop-color='%230f766e'/%3E%3C/linearGradient%3E%3ClinearGradient id='klGold' x1='34' y1='8' x2='56' y2='30' gradientUnits='userSpaceOnUse'%3E%3Cstop offset='0%25' stop-color='%23fef08a'/%3E%3Cstop offset='55%25' stop-color='%23facc15'/%3E%3Cstop offset='100%25' stop-color='%23f59e0b'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='2' y='2' width='60' height='60' rx='16' fill='url(%23klBg)' stroke='%23fbbf24' stroke-width='2.5'/%3E%3Crect x='5.5' y='5.5' width='53' height='53' rx='13' stroke='%23ffffff' stroke-opacity='0.18' stroke-width='1'/%3E%3Cpath d='M12.5 21H18.5V31.5L27.5 21H34.5L24.5 32.5L35 46H27.8L18.5 34.2V46H12.5V21Z' fill='%23ffffff'/%3E%3Cpath d='M36.5 27H42.3V40.8H51.5V46H36.5V27Z' fill='%23ffffff'/%3E%3Cpath d='M47 9L49.4 15.2L56 15.8L50.9 20L52.5 26.5L47 22.9L41.5 26.5L43.1 20L38 15.8L44.6 15.2L47 9Z' fill='url(%23klGold)' stroke='%23fef9c3' stroke-width='1' stroke-linejoin='round'/%3E%3Ccircle cx='56' cy='10' r='1.6' fill='%23fef08a'/%3E%3Ccircle cx='35.5' cy='11.5' r='1.3' fill='%23fde047'/%3E%3C/svg%3E" />
    <script src="https://cdn.tailwindcss.com">${closeScript}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600;700&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>
      html { font-family: "Plus Jakarta Sans", "Noto Sans Bengali", "Noto Sans Malayalam", "Noto Sans Tamil", system-ui, sans-serif; }
      .font-mono-tabular { font-family: "JetBrains Mono", monospace; font-variant-numeric: tabular-nums; }
    </style>
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <div id="root"></div>

    <script type="module">
      import React, { useEffect, useRef, useState } from 'https://esm.sh/react@18.3.1';
      import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';
      import htm from 'https://esm.sh/htm@3.1.1';
      import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js';
      import {
        getFirestore, collection, doc, query, orderBy, limit, where, Timestamp,
        onSnapshot, addDoc, getDoc, getDocs, setDoc, writeBatch, runTransaction, serverTimestamp
      } from 'https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js';

      const html = htm.bind(React.createElement);
      const firebaseConfig = ${safeConfigJson};
      const TRANSLATIONS = ${safeTranslationsJson};
      const STICKERS = ${safeStickersJson};
      const STICKER_MAP = Object.fromEntries(STICKERS.all.map((s) => [s.id, s]));
      function isAdminHashRoute(hash) {
        const cleaned = (hash || '').replace(/^#\\/?/, '').split('?')[0].replace(/\\/+$/, '').trim().toLowerCase();
        return cleaned === 'admin' || cleaned === 'admin-panel';
      }
      const LANG_OPTIONS = [
        ['en', 'English'],
        ['bn', 'বাংলা'],
        ['ml', 'മലയാളം'],
        ['ta', 'தமிழ்']
      ];
      const ROOM_ORDER = ['kerala', 'dear_1pm', 'dear_6pm', 'dear_8pm'];
      const ROOM_BANNER_TITLES = {
        kerala: 'KERALA LOTTERY',
        dear_1pm: 'DEAR LOTTERY 1 PM',
        dear_6pm: 'DEAR LOTTERY 6 PM',
        dear_8pm: 'DEAR LOTTERY 8 PM'
      };
      const COOLDOWN_SECONDS = ${LIMITS.COOLDOWN_SECONDS};
      const URL_REGEX = new RegExp(${JSON.stringify(EXTERNAL_URL_REGEX.source)}, 'i');
      const PHONE_REGEX = new RegExp(${JSON.stringify(PHONE_NUMBER_REGEX.source)}, 'i');
      const PROFANITY_REGEX = new RegExp(${JSON.stringify(PROFANITY_REGEX.source)}, 'i');
      const AVATARS = [
        'bg-emerald-100 text-emerald-900 border-emerald-200',
        'bg-sky-100 text-sky-900 border-sky-200',
        'bg-indigo-100 text-indigo-900 border-indigo-200',
        'bg-rose-100 text-rose-900 border-rose-200',
        'bg-violet-100 text-violet-900 border-violet-200',
        'bg-cyan-100 text-cyan-900 border-cyan-200',
        'bg-orange-100 text-orange-900 border-orange-200'
      ];

      function normalizeNick(raw) {
        return (raw || '').trim().replace(/\\s+/g, ' ').slice(0, 24).toLowerCase();
      }

      function getAvatarClass(name, isAdmin) {
        if (isAdmin) return 'bg-amber-100 text-amber-950 border-amber-300';
        const clean = (name || 'Guest').trim();
        let h = 0;
        for (let i = 0; i < clean.length; i++) h = (h * 31 + clean.charCodeAt(i)) >>> 0;
        return AVATARS[h % AVATARS.length];
      }

      function getInitials(name) {
        const clean = (name || 'G').trim();
        const parts = clean.split(/[\\s_.-]+/).filter(Boolean);
        if (parts.length >= 2) {
          return (Array.from(parts[0])[0] + Array.from(parts[1])[0]).toUpperCase();
        }
        const chars = Array.from(clean);
        if (chars.length <= 1) return (chars[0] || 'G').toUpperCase();
        const ascii = /^[A-Za-z0-9]/.test(chars[0]) && /^[A-Za-z0-9]/.test(chars[1]);
        return ascii ? (chars[0] + chars[1]).toUpperCase() : chars[0];
      }

      const IST_OFFSET_MS = 330 * 60 * 1000;
      function getIstDayKey(nowMs = Date.now()) {
        const d = new Date(nowMs + IST_OFFSET_MS);
        const y = d.getUTCFullYear();
        const m = String(d.getUTCMonth() + 1).padStart(2, '0');
        const day = String(d.getUTCDate()).padStart(2, '0');
        return \`\${y}-\${m}-\${day}\`;
      }
      function getIstMidnightStartMs(nowMs = Date.now()) {
        const d = new Date(nowMs + IST_OFFSET_MS);
        return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - IST_OFFSET_MS;
      }
      function isMessageFromTodayIst(msg, todayKey, midnightStartMs) {
        if (msg && typeof msg.dayKey === 'string' && /^\\d{4}-\\d{2}-\\d{2}$/.test(msg.dayKey)) {
          return msg.dayKey === todayKey;
        }
        const ts = msg && msg.createdAt;
        if (!ts || typeof ts.toMillis !== 'function') return true;
        return ts.toMillis() >= midnightStartMs;
      }

      function renderBannerBackdrop(rid) {
        if (rid === 'kerala') {
          return html\`
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <div className="absolute -left-6 -bottom-6 w-28 h-28 rounded-full bg-amber-300/15 blur-md"></div>
              <svg viewBox="0 0 120 120" className="absolute -left-2 -bottom-1 w-28 h-28 text-white/15" fill="currentColor">
                <path d="M48 118 C46 92, 52 68, 62 46 L68 48 C59 70, 55 92, 57 118 Z" />
                <circle cx="62" cy="50" r="4" />
                <circle cx="68" cy="51" r="4" />
                <circle cx="65" cy="54" r="3.8" />
                <path d="M64 46 C48 28, 28 30, 14 42 C30 37, 46 39, 62 48 Z" />
                <path d="M64 46 C44 18, 22 14, 10 22 C28 21, 46 29, 63 46 Z" />
                <path d="M65 45 C60 20, 74 8, 92 10 C77 16, 68 28, 66 46 Z" />
                <path d="M66 46 C84 26, 104 28, 116 40 C100 35, 84 37, 67 48 Z" />
                <path d="M66 48 C84 44, 100 54, 108 68 C94 58, 80 53, 66 50 Z" />
                <path d="M62 48 C46 50, 32 62, 26 76 C37 64, 49 56, 62 50 Z" />
              </svg>
            </div>
          \`;
        }
        return html\`
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-amber-300/15 blur-md"></div>
            <svg viewBox="0 0 120 120" className="absolute -left-2 -bottom-2 w-26 h-26 text-amber-200/20" fill="currentColor">
              <path d="M56 14 L65 40 L92 40 L70 56 L78 83 L56 67 L34 83 L42 56 L20 40 L47 40 Z" />
              <circle cx="96" cy="24" r="4" />
              <circle cx="22" cy="84" r="3" />
              <path d="M95 72 L98 80 L106 83 L98 86 L95 94 L92 86 L84 83 L92 80 Z" />
            </svg>
          </div>
        \`;
      }

      function renderBannerIcon(rid) {
        if (rid === 'kerala') {
          return html\`
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center shrink-0 shadow-xs">
              <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
                <path d="M16 32 C16 25, 18 19, 20 14" stroke="#FDE68A" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="18.5" cy="15.5" r="1.7" fill="#92400E" />
                <circle cx="21.5" cy="15.5" r="1.7" fill="#92400E" />
                <path d="M20 13.5 C14 9, 8 10, 5 14 C10 12.5, 15 13, 19.5 14.5 Z" fill="#A7F3D0" />
                <path d="M20 13.5 C14 6, 8 6, 5 9 C10 8.5, 15 10, 19.5 13.5 Z" fill="#ECFDF5" />
                <path d="M20 13.5 C21 6, 26 5, 31 7 C27 8.5, 23 10.5, 20.5 13.5 Z" fill="#ECFDF5" />
                <path d="M20.5 13.5 C26 10, 31 12, 33 16 C29 14, 24.5 13.5, 20.5 14.5 Z" fill="#A7F3D0" />
              </svg>
            </div>
          \`;
        }
        return html\`
          <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-xs border border-white/30 flex items-center justify-center shrink-0 shadow-xs">
            <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
              <path d="M18 5 L21.4 13.1 L30 13.8 L23.5 19.5 L25.5 28 L18 23.4 L10.5 28 L12.5 19.5 L6 13.8 L14.6 13.1 Z" fill="#FDE047" stroke="#FEF9C3" strokeWidth="1.2" strokeLinejoin="round" />
              <circle cx="29" cy="8" r="1.4" fill="#FFFFFF" />
              <circle cx="7" cy="9" r="1.2" fill="#FEF08A" />
            </svg>
          </div>
        \`;
      }

      const app = initializeApp(firebaseConfig);
      const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

      function getClientId() {
        let id = localStorage.getItem('dlkl_client_id');
        if (!id || !/^[a-zA-Z0-9_-]{8,64}$/.test(id)) {
          id = 'usr_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
          localStorage.setItem('dlkl_client_id', id);
        }
        return id;
      }

      function isNetworkOrOfflineError(error) {
        if (typeof navigator !== 'undefined' && !navigator.onLine) return true;
        if (!error) return false;
        const code = typeof error.code === 'string' ? error.code.toLowerCase() : '';
        const msg = typeof error.message === 'string' ? error.message.toLowerCase() : '';
        if (code.includes('permission-denied')) return false;
        return (
          code.includes('unavailable') ||
          code.includes('deadline-exceeded') ||
          code.includes('network-request-failed') ||
          msg.includes('offline') ||
          msg.includes('network') ||
          msg.includes('failed to fetch') ||
          msg.includes('client is offline') ||
          msg.includes('timeout')
        );
      }

      function withWriteTimeout(promise, timeoutMs = 12000) {
        let timerId;
        const timeoutPromise = new Promise((_, reject) => {
          timerId = setTimeout(() => {
            reject(new Error('Network write timeout'));
          }, timeoutMs);
        });
        return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timerId));
      }

      function renderBrandLogo(size = 'md') {
        const sizeClass = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-9 h-9';
        const bgId = 'kl_bg_' + size;
        const goldId = 'kl_gold_' + size;
        return html\`
          <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className=\${sizeClass + ' shrink-0 drop-shadow-xs'}>
            <defs>
              <linearGradient id=\${bgId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#312e81" />
                <stop offset="55%" stopColor="#1e3a8a" />
                <stop offset="100%" stopColor="#0f766e" />
              </linearGradient>
              <linearGradient id=\${goldId} x1="34" y1="8" x2="56" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="55%" stopColor="#facc15" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="60" height="60" rx="16" fill=\${'url(#' + bgId + ')'} stroke="#fbbf24" strokeWidth="2.5" />
            <rect x="5.5" y="5.5" width="53" height="53" rx="13" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />
            <path d="M12.5 21H18.5V31.5L27.5 21H34.5L24.5 32.5L35 46H27.8L18.5 34.2V46H12.5V21Z" fill="#ffffff" />
            <path d="M36.5 27H42.3V40.8H51.5V46H36.5V27Z" fill="#ffffff" />
            <path d="M47 9L49.4 15.2L56 15.8L50.9 20L52.5 26.5L47 22.9L41.5 26.5L43.1 20L38 15.8L44.6 15.2L47 9Z" fill=\${'url(#' + goldId + ')'} stroke="#fef9c3" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="56" cy="10" r="1.6" fill="#fef08a" />
            <circle cx="35.5" cy="11.5" r="1.3" fill="#fde047" />
          </svg>
        \`;
      }

      function resolveSticker(msg) {
        if (!msg) return null;
        if (msg.stickerId && STICKER_MAP[msg.stickerId]) return STICKER_MAP[msg.stickerId];
        if (msg.type === 'sticker') {
          const val = (msg.stickerValue || msg.text || '').trim();
          const byValue = STICKERS.all.find((s) => s.label.toLowerCase() === val.toLowerCase());
          if (byValue) return byValue;
          if (val) {
            const cat = msg.stickerCategory === 'winning' || msg.stickerCategory === 'guessing' ? msg.stickerCategory : 'numbers';
            return {
              id: msg.stickerId || 'custom_' + val,
              category: cat,
              label: val,
              subLabel: cat === 'winning' ? 'WIN' : cat === 'guessing' ? 'GUESS' : undefined,
              sendText: val,
              badgeClass: cat === 'winning'
                ? 'bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-amber-950 border-amber-200'
                : 'bg-gradient-to-br from-indigo-600 to-teal-700 text-white border-indigo-400',
              iconKey: cat === 'winning' ? 'trophy' : 'sparkles'
            };
          }
        }
        return null;
      }

      function renderStickerCard(st) {
        if (!st) return null;
        if (st.category === 'numbers') {
          return html\`
            <div className="my-1 inline-flex select-none">
              <div className=\${\`relative overflow-hidden w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-2xl border-2 shadow-md ring-2 ring-white/80 flex flex-col items-center justify-center \${st.badgeClass}\`}>
                <span className="pointer-events-none absolute -top-3 -right-3 w-8 h-8 rounded-full bg-white/25" aria-hidden="true"></span>
                <span className="relative text-[9px] font-extrabold uppercase tracking-widest opacity-90 leading-none">NO.</span>
                <span className="relative text-3xl sm:text-[34px] font-black font-mono-tabular leading-none mt-0.5 drop-shadow-xs">\${st.label}</span>
              </div>
            </div>
          \`;
        }
        const iconMap = {
          trophy: '🏆', crown: '👑', award: '🏅', sparkles: '✨', star: '⭐',
          board: '🎯', target: '🎯', flame: '🔥', number: '#'
        };
        return html\`
          <div className="my-1 inline-flex select-none">
            <div className=\${\`relative overflow-hidden px-3.5 py-2.5 rounded-2xl border-2 shadow-md ring-2 ring-white/80 inline-flex items-center gap-2.5 \${st.badgeClass}\`}>
              <span className="pointer-events-none absolute -top-4 -right-4 w-12 h-12 rounded-full bg-white/20" aria-hidden="true"></span>
              <span className="relative w-8 h-8 rounded-xl bg-black/15 border border-white/25 flex items-center justify-center shrink-0 text-base leading-none">\${iconMap[st.iconKey] || '✨'}</span>
              <div className="relative text-left leading-tight pr-0.5">
                <div className="text-xs sm:text-sm font-black tracking-wide uppercase drop-shadow-2xs">\${st.label}</div>
                \${st.subLabel && html\`<div className="text-[9px] font-bold opacity-95 uppercase tracking-wider mt-0.5">\${st.subLabel}</div>\`}
              </div>
            </div>
          </div>
        \`;
      }

      function App() {
        const [lang, setLang] = useState(localStorage.getItem('dlkl_lang') || '${initialLang}');
        const [isAdminRoute, setIsAdminRoute] = useState(() => isAdminHashRoute(window.location.hash));
        const [adminTab, setAdminTab] = useState('messages');
        const [view, setView] = useState('lobby');
        const [lobbyTab, setLobbyTab] = useState('rooms');
        const [activeRoom, setActiveRoom] = useState('kerala');
        const [nickname, setNickname] = useState(localStorage.getItem('dlkl_nick') || '');
        const [nickDraft, setNickDraft] = useState(nickname);
        const [showSettings, setShowSettings] = useState(false);
        const [stickerOpen, setStickerOpen] = useState(false);
        const [stickerCat, setStickerCat] = useState('numbers');
        const [pollQuestion, setPollQuestion] = useState('');
        const [pollOptions, setPollOptions] = useState(['', '']);
        const [pollError, setPollError] = useState('');
        const [messages, setMessages] = useState([]);
        const [polls, setPolls] = useState([]);
        const [userVotes, setUserVotes] = useState({});
        const [leaderboard, setLeaderboard] = useState([]);
        const [mutedUsers, setMutedUsers] = useState([]);
        const [replyTarget, setReplyTarget] = useState(null);
        const [highlightedId, setHighlightedId] = useState(null);
        const [copiedMsgId, setCopiedMsgId] = useState(null);
        const [shareCopied, setShareCopied] = useState(false);
        const [seoExpanded, setSeoExpanded] = useState(false);
        const [showAddToHome, setShowAddToHome] = useState(false);
        const [langMenuOpen, setLangMenuOpen] = useState(false);
        const [searchQuery, setSearchQuery] = useState('');
        const [isNearBottom, setIsNearBottom] = useState(true);
        const [newMessagesWhileAway, setNewMessagesWhileAway] = useState(0);
        const [announcement, setAnnouncement] = useState('');
        const [bannerDraft, setBannerDraft] = useState('');
        const [bannerSavedMsg, setBannerSavedMsg] = useState(false);
        const [adminMsgDraft, setAdminMsgDraft] = useState('');
        const [sendingAdminMsg, setSendingAdminMsg] = useState(false);
        const [adminMsgSent, setAdminMsgSent] = useState(false);
        const [text, setText] = useState('');
        const [errorMsg, setErrorMsg] = useState('');
        const [sending, setSending] = useState(false);
        const [retryableNetworkError, setRetryableNetworkError] = useState(false);
        const [pendingStickerRetry, setPendingStickerRetry] = useState(null);
        const [isOffline, setIsOffline] = useState(() => typeof navigator !== 'undefined' ? !navigator.onLine : false);
        const [cooldownLeft, setCooldownLeft] = useState(() => {
          const raw = Number(localStorage.getItem('dlkl_last_sent') || '0');
          if (raw > 0) {
            const diff = Math.ceil((raw + COOLDOWN_SECONDS * 1000 - Date.now()) / 1000);
            return diff > 0 ? diff : 0;
          }
          return 0;
        });

        const [adminPin, setAdminPin] = useState(sessionStorage.getItem('dlkl_admin_pin') || '');
        const [pinInput, setPinInput] = useState('');
        const [pinError, setPinError] = useState('');
        const [newPinInput, setNewPinInput] = useState('');
        const [newPinMsg, setNewPinMsg] = useState('');
        const [newPinError, setNewPinError] = useState('');

        // Admin Leaderboard add/edit states
        const [lbNick, setLbNick] = useState('');
        const [lbChecks, setLbChecks] = useState({ kerala: true, dear1pm: false, dear6pm: false, dear8pm: false });
        const [lbError, setLbError] = useState('');
        const [lbEditId, setLbEditId] = useState(null);
        const [lbEditNick, setLbEditNick] = useState('');

        // Admin Mute form & Clear Room states
        const [muteNickInput, setMuteNickInput] = useState('');
        const [muteReasonInput, setMuteReasonInput] = useState('');
        const [muteFormError, setMuteFormError] = useState('');
        const [clearRoomId, setClearRoomId] = useState('kerala');
        const [confirmClear, setConfirmClear] = useState(false);
        const [clearingRoom, setClearingRoom] = useState(false);
        const [clearSuccess, setClearSuccess] = useState('');

        const [istDayKey, setIstDayKey] = useState(() => getIstDayKey());
        const cleanedRoomDayRef = useRef({});
        const endRef = useRef(null);
        const feedRef = useRef(null);
        const prevMsgCountRef = useRef(0);
        const inputRef = useRef(null);
        const langMenuRef = useRef(null);
        const logoTapRef = useRef({ count: 0, lastTs: 0 });
        const clientId = useRef(getClientId()).current;

        const istMidnightStartMs = getIstMidnightStartMs();
        const visibleMessages = messages.filter((m) => isMessageFromTodayIst(m, istDayKey, istMidnightStartMs));
        const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
        const isAdmin = Boolean(adminPin);
        const activeRoomInfo = t.rooms[activeRoom];
        const activeCount = activeRoomInfo.activeCount + (nickname.trim().length >= 2 ? 1 : 0);
        const ownNormNick = nickname.trim().length >= 2 ? normalizeNick(nickname) : '';
        const isUserMuted = !isAdmin && mutedUsers.some((m) =>
          (m.clientId && m.clientId === clientId) || (ownNormNick && m.normalizedNickname === ownNormNick)
        );
        const normalizedSearch = searchQuery.trim().toLowerCase();
        const matchesSearch = (msg) => {
          if (!normalizedSearch) return true;
          return (
            (msg.nickname && msg.nickname.toLowerCase().includes(normalizedSearch)) ||
            (msg.text && msg.text.toLowerCase().includes(normalizedSearch)) ||
            (msg.stickerValue && msg.stickerValue.toLowerCase().includes(normalizedSearch)) ||
            (msg.replyToNickname && msg.replyToNickname.toLowerCase().includes(normalizedSearch)) ||
            (msg.replyToText && msg.replyToText.toLowerCase().includes(normalizedSearch))
          );
        };
        const filteredStarterMessages = normalizedSearch ? activeRoomInfo.starterMessages.filter(matchesSearch) : activeRoomInfo.starterMessages;
        const filteredVisibleMessages = normalizedSearch ? visibleMessages.filter(matchesSearch) : visibleMessages;

        useEffect(() => {
          const handleOnline = () => {
            setIsOffline(false);
            setRetryableNetworkError(false);
          };
          const handleOffline = () => setIsOffline(true);
          window.addEventListener('online', handleOnline);
          window.addEventListener('offline', handleOffline);
          return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
          };
        }, []);

        useEffect(() => {
          const onHashChange = () => {
            setIsAdminRoute(isAdminHashRoute(window.location.hash));
          };
          window.addEventListener('hashchange', onHashChange);
          return () => window.removeEventListener('hashchange', onHashChange);
        }, []);

        const handleOpenAdminRoute = () => {
          window.location.hash = '#admin-panel';
          setShowSettings(false);
          setLangMenuOpen(false);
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
          try {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
          } catch {
            window.location.hash = '';
          }
          setIsAdminRoute(false);
        };

        useEffect(() => {
          if (!langMenuOpen) return;
          const onPointerDown = (e) => {
            if (langMenuRef.current && !langMenuRef.current.contains(e.target)) {
              setLangMenuOpen(false);
            }
          };
          const onKeyDown = (e) => {
            if (e.key === 'Escape') setLangMenuOpen(false);
          };
          document.addEventListener('mousedown', onPointerDown);
          document.addEventListener('keydown', onKeyDown);
          return () => {
            document.removeEventListener('mousedown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
          };
        }, [langMenuOpen]);

        useEffect(() => {
          localStorage.setItem('dlkl_lang', lang);
          document.documentElement.lang = lang;
        }, [lang]);

        useEffect(() => {
          const syncIstDay = () => {
            const next = getIstDayKey();
            setIstDayKey((prev) => (prev === next ? prev : next));
          };
          const iv = setInterval(syncIstDay, 30000);
          const onVis = () => { if (document.visibilityState === 'visible') syncIstDay(); };
          window.addEventListener('focus', syncIstDay);
          document.addEventListener('visibilitychange', onVis);
          return () => {
            clearInterval(iv);
            window.removeEventListener('focus', syncIstDay);
            document.removeEventListener('visibilitychange', onVis);
          };
        }, []);

        useEffect(() => {
          if (cooldownLeft <= 0) return;
          const timer = setTimeout(() => setCooldownLeft((p) => Math.max(0, p - 1)), 1000);
          return () => clearTimeout(timer);
        }, [cooldownLeft]);

        // Leaderboard & Muted Users listeners
        useEffect(() => {
          const lbQ = query(collection(db, 'community', 'global', 'leaderboard'), orderBy('score', 'desc'), limit(50));
          const lbUnsub = onSnapshot(lbQ, (snap) => {
            const list = snap.docs
              .map((d) => ({ id: d.id, ...d.data() }))
              .sort((a, b) => {
                if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
                const bt = b.updatedAt && b.updatedAt.toMillis ? b.updatedAt.toMillis() : 0;
                const at = a.updatedAt && a.updatedAt.toMillis ? a.updatedAt.toMillis() : 0;
                return bt - at;
              });
            setLeaderboard(list);
          });
          const muteQ = query(collection(db, 'community', 'global', 'mutedUsers'), limit(100));
          const muteUnsub = onSnapshot(muteQ, (snap) => {
            setMutedUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
          });
          return () => { lbUnsub(); muteUnsub(); };
        }, []);

        useEffect(() => {
          let cancelled = false;
          setReplyTarget(null);
          setSearchQuery('');
          setRetryableNetworkError(false);
          setPendingStickerRetry(null);
          setPolls([]);
          setUserVotes({});
          setIsNearBottom(true);
          setNewMessagesWhileAway(0);
          prevMsgCountRef.current = 0;

          const roomUnsub = onSnapshot(doc(db, 'rooms', activeRoom), (snap) => {
            const ann = snap.exists() ? (snap.data().announcement || '') : '';
            setAnnouncement(ann);
            setBannerDraft(ann);
          });
          const msgQ = query(
            collection(db, 'rooms', activeRoom, 'messages'),
            orderBy('createdAt', 'desc'),
            limit(80)
          );
          const msgUnsub = onSnapshot(msgQ, (snap) => {
            const list = snap.docs.map((d) => ({ id: d.id, ...d.data() })).reverse();
            setMessages(list);
          });
          const pollQ = query(
            collection(db, 'rooms', activeRoom, 'polls'),
            orderBy('createdAt', 'desc'),
            limit(5)
          );
          const pollUnsub = onSnapshot(pollQ, (snap) => {
            const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
            setPolls(list);
            list.forEach((p) => {
              getDoc(doc(db, 'rooms', activeRoom, 'polls', p.id, 'votes', clientId))
                .then((vs) => {
                  if (!cancelled && vs.exists() && typeof vs.data().optionIndex === 'number') {
                    setUserVotes((prev) => ({ ...prev, [p.id]: vs.data().optionIndex }));
                  }
                })
                .catch(() => {});
            });
          });
          return () => { cancelled = true; roomUnsub(); msgUnsub(); pollUnsub(); };
        }, [activeRoom, clientId]);

        useEffect(() => {
          let cancelled = false;
          if (cleanedRoomDayRef.current[activeRoom] === istDayKey) return;
          cleanedRoomDayRef.current[activeRoom] = istDayKey;
          const cleanupExpired = async () => {
            const safeCutoff = Timestamp.fromMillis(getIstMidnightStartMs() - 5000);
            try {
              while (!cancelled) {
                const expiredSnap = await getDocs(query(
                  collection(db, 'rooms', activeRoom, 'messages'),
                  where('createdAt', '<', safeCutoff),
                  limit(100)
                ));
                if (cancelled || expiredSnap.empty) break;
                const batch = writeBatch(db);
                expiredSnap.docs.forEach((d) => batch.delete(d.ref));
                await batch.commit();
                if (expiredSnap.size < 100) break;
              }
            } catch {}
          };
          cleanupExpired();
          return () => { cancelled = true; };
        }, [activeRoom, istDayKey]);

        useEffect(() => {
          if (view !== 'room') return;
          const prev = prevMsgCountRef.current;
          const curr = visibleMessages.length;
          prevMsgCountRef.current = curr;
          if (curr === 0) return;
          if (prev === 0 || isNearBottom) {
            endRef.current?.scrollIntoView({ behavior: prev === 0 ? 'auto' : 'smooth' });
            setNewMessagesWhileAway(0);
          } else if (curr > prev) {
            setNewMessagesWhileAway((p) => p + (curr - prev));
          }
        }, [visibleMessages.length, activeRoom, view, isNearBottom]);

        const handleFeedScroll = () => {
          const el = feedRef.current;
          if (!el) return;
          const near = el.scrollHeight - el.scrollTop - el.clientHeight < 90;
          setIsNearBottom(near);
          if (near) setNewMessagesWhileAway(0);
        };

        const handleJumpToLatest = () => {
          endRef.current?.scrollIntoView({ behavior: 'smooth' });
          setIsNearBottom(true);
          setNewMessagesWhileAway(0);
        };

        const handleCopyMsg = async (id, body) => {
          try { await navigator.clipboard.writeText(body); } catch {}
          setCopiedMsgId(id);
          setTimeout(() => setCopiedMsgId((p) => (p === id ? null : p)), 1800);
        };

        const handleShare = async (roomLabel) => {
          const url = window.location.href;
          const title = roomLabel ? \`\${roomLabel} – \${t.appName}\` : t.appName;
          if (navigator.share) {
            try { await navigator.share({ title, text: t.shareTextTemplate, url }); return; } catch {}
          }
          try {
            await navigator.clipboard.writeText(url);
            setShareCopied(true);
            setTimeout(() => setShareCopied(false), 2200);
          } catch {}
        };

        const handleQuickInsert = (snippet) => {
          setErrorMsg('');
          setText((prev) => {
            if (!prev.trim()) return snippet.slice(0, 500);
            const sep = prev.endsWith(' ') ? '' : ' ';
            return (prev + sep + snippet).slice(0, 500);
          });
          inputRef.current?.focus();
        };

        const handleScrollToMsg = (targetId) => {
          const el = document.querySelector(\`[data-msg-id="\${targetId}"]\`);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setHighlightedId(targetId);
            setTimeout(() => setHighlightedId((p) => (p === targetId ? null : p)), 1800);
          }
        };

        const sendTextMessage = async () => {
          if (sending) return;
          setErrorMsg('');
          setRetryableNetworkError(false);
          setPendingStickerRetry(null);
          if (!isAdmin && (!nickname || nickname.trim().length < 2)) {
            setNickDraft(nickname);
            setShowSettings(true);
            return;
          }
          if (isUserMuted) {
            setErrorMsg(t.mutedUserError);
            return;
          }
          if (!isAdmin && cooldownLeft > 0) {
            setErrorMsg(\`\${t.cooldownErrorPrefix} \${cooldownLeft} \${t.cooldownErrorSuffix}\`);
            return;
          }
          const clean = text.trim().slice(0, 500);
          if (!clean) {
            setErrorMsg(t.emptyMessageError);
            return;
          }
          if (!isAdmin) {
            if (URL_REGEX.test(clean)) { setErrorMsg(t.urlBlockedError); return; }
            if (PHONE_REGEX.test(clean)) { setErrorMsg(t.phoneBlockedError); return; }
            if (PROFANITY_REGEX.test(clean)) { setErrorMsg(t.profanityBlockedError); return; }
          }
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setIsOffline(true);
            setErrorMsg(t.networkRetryError);
            setRetryableNetworkError(true);
            return;
          }
          const senderNick = (nickname && nickname.trim().length >= 2) ? nickname.trim().slice(0, 24) : 'Admin';
          const replyFields = replyTarget
            ? {
                replyToId: String(replyTarget.id).slice(0, 128),
                replyToNickname: String(replyTarget.nickname).trim().slice(0, 24) || 'Member',
                replyToText: String(replyTarget.text).trim().slice(0, 160) || '...'
              }
            : {};
          setSending(true);
          try {
            if (isAdmin) {
              const batch = writeBatch(db);
              const msgRef = doc(collection(db, 'rooms', activeRoom, 'messages'));
              batch.set(doc(db, 'adminAudit', msgRef.id), {
                pin: adminPin, action: 'admin_post', roomId: activeRoom,
                targetId: msgRef.id, createdAt: serverTimestamp()
              });
              batch.set(msgRef, {
                roomId: activeRoom, nickname: senderNick, text: clean, type: 'text', clientId,
                isAdmin: true, dayKey: getIstDayKey(), ...replyFields, createdAt: serverTimestamp()
              });
              await withWriteTimeout(batch.commit());
            } else {
              await withWriteTimeout(addDoc(collection(db, 'rooms', activeRoom, 'messages'), {
                roomId: activeRoom, nickname: senderNick, text: clean, type: 'text', clientId,
                isAdmin: false, dayKey: getIstDayKey(), ...replyFields, createdAt: serverTimestamp()
              }));
              localStorage.setItem('dlkl_last_sent', String(Date.now()));
              setCooldownLeft(COOLDOWN_SECONDS);
            }
            setIsOffline(false);
            setText('');
            setReplyTarget(null);
            setIsNearBottom(true);
            setNewMessagesWhileAway(0);
          } catch (err) {
            if (isNetworkOrOfflineError(err)) {
              setIsOffline(true);
              setErrorMsg(t.networkRetryError);
              setRetryableNetworkError(true);
            } else {
              setErrorMsg(err.message || 'Failed to send');
            }
          } finally {
            setSending(false);
          }
        };

        const handleSend = (e) => {
          e.preventDefault();
          sendTextMessage();
        };

        const handleSendSticker = async (st) => {
          if (sending) return;
          setErrorMsg('');
          setRetryableNetworkError(false);
          setPendingStickerRetry(null);
          if (!isAdmin && (!nickname || nickname.trim().length < 2)) {
            setNickDraft(nickname);
            setShowSettings(true);
            return;
          }
          if (isUserMuted) { setErrorMsg(t.mutedUserError); return; }
          if (!isAdmin && cooldownLeft > 0) {
            setErrorMsg(\`\${t.cooldownErrorPrefix} \${cooldownLeft} \${t.cooldownErrorSuffix}\`);
            return;
          }
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setIsOffline(true);
            setErrorMsg(t.networkRetryError);
            setRetryableNetworkError(true);
            setPendingStickerRetry(st);
            return;
          }
          const senderNick = (nickname && nickname.trim().length >= 2) ? nickname.trim().slice(0, 24) : 'Admin';
          const replyFields = replyTarget
            ? {
                replyToId: String(replyTarget.id).slice(0, 128),
                replyToNickname: String(replyTarget.nickname).trim().slice(0, 24) || 'Member',
                replyToText: String(replyTarget.text).trim().slice(0, 160) || '...'
              }
            : {};
          setSending(true);
          try {
            if (isAdmin) {
              const batch = writeBatch(db);
              const msgRef = doc(collection(db, 'rooms', activeRoom, 'messages'));
              batch.set(doc(db, 'adminAudit', msgRef.id), {
                pin: adminPin, action: 'admin_post', roomId: activeRoom,
                targetId: msgRef.id, createdAt: serverTimestamp()
              });
              batch.set(msgRef, {
                roomId: activeRoom, nickname: senderNick, text: st.sendText, type: 'sticker',
                stickerId: st.id, stickerCategory: st.category, stickerValue: st.label,
                clientId, isAdmin: true, dayKey: getIstDayKey(), ...replyFields,
                createdAt: serverTimestamp()
              });
              await withWriteTimeout(batch.commit());
            } else {
              await withWriteTimeout(addDoc(collection(db, 'rooms', activeRoom, 'messages'), {
                roomId: activeRoom, nickname: senderNick, text: st.sendText, type: 'sticker',
                stickerId: st.id, stickerCategory: st.category, stickerValue: st.label,
                clientId, isAdmin: false, dayKey: getIstDayKey(), ...replyFields,
                createdAt: serverTimestamp()
              }));
              localStorage.setItem('dlkl_last_sent', String(Date.now()));
              setCooldownLeft(COOLDOWN_SECONDS);
            }
            setIsOffline(false);
            setStickerOpen(false);
            setReplyTarget(null);
            setIsNearBottom(true);
            setNewMessagesWhileAway(0);
          } catch (err) {
            if (isNetworkOrOfflineError(err)) {
              setIsOffline(true);
              setErrorMsg(t.networkRetryError);
              setRetryableNetworkError(true);
              setPendingStickerRetry(st);
            } else {
              setErrorMsg(err.message || 'Failed to send sticker');
            }
          } finally {
            setSending(false);
          }
        };

        const handleCreatePoll = async (e) => {
          e.preventDefault();
          if (!isAdmin) return;
          setPollError('');
          const qText = pollQuestion.trim().slice(0, 160);
          if (qText.length < 3) { setPollError(t.pollQuestionError); return; }
          const opts = pollOptions.map((o) => o.trim().slice(0, 60)).filter(Boolean);
          if (opts.length < 2 || opts.length > 4) { setPollError(t.pollOptionsError); return; }
          try {
            const counts = opts.map(() => 0);
            const batch = writeBatch(db);
            const pollRef = doc(collection(db, 'rooms', activeRoom, 'polls'));
            batch.set(doc(db, 'adminAudit', pollRef.id), {
              pin: adminPin, action: 'admin_post', roomId: activeRoom,
              targetId: pollRef.id, createdAt: serverTimestamp()
            });
            batch.set(pollRef, {
              roomId: activeRoom, question: qText, options: opts, counts,
              createdBy: nickname.trim().slice(0, 24) || t.adminTag, clientId, isAdmin: true,
              createdAt: serverTimestamp(), updatedAt: serverTimestamp()
            });
            await batch.commit();
            setPollQuestion('');
            setPollOptions(['', '']);
          } catch (err) {
            setPollError(err.message || 'Failed to publish poll');
          }
        };

        const handleVotePoll = async (pollId, optionIndex) => {
          const pollRef = doc(db, 'rooms', activeRoom, 'polls', pollId);
          const voteRef = doc(db, 'rooms', activeRoom, 'polls', pollId, 'votes', clientId);
          await runTransaction(db, async (tx) => {
            const pSnap = await tx.get(pollRef);
            const vSnap = await tx.get(voteRef);
            if (!pSnap.exists()) return;
            const counts = [...(pSnap.data().counts || [])];
            if (vSnap.exists()) {
              const oldIdx = vSnap.data().optionIndex;
              if (oldIdx === optionIndex) return;
              if (typeof oldIdx === 'number' && counts[oldIdx] > 0) counts[oldIdx] -= 1;
            }
            counts[optionIndex] = (counts[optionIndex] || 0) + 1;
            tx.set(voteRef, { clientId, optionIndex, updatedAt: serverTimestamp() });
            tx.update(pollRef, { counts, updatedAt: serverTimestamp() });
          });
          setUserVotes((prev) => ({ ...prev, [pollId]: optionIndex }));
        };

        const handleDeletePoll = async (pollId) => {
          if (!isAdmin) return;
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'delpoll_' + pollId), {
            pin: adminPin, action: 'delete_poll', roomId: activeRoom,
            targetId: pollId, createdAt: serverTimestamp()
          });
          batch.delete(doc(db, 'rooms', activeRoom, 'polls', pollId));
          await batch.commit();
        };

        const handleDelete = async (msgId) => {
          if (!isAdmin) return;
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'del_' + msgId), {
            pin: adminPin, action: 'delete', roomId: activeRoom,
            targetId: msgId, createdAt: serverTimestamp()
          });
          batch.delete(doc(db, 'rooms', activeRoom, 'messages', msgId));
          await batch.commit();
        };

        const handlePinMsg = async (senderName, body) => {
          if (!isAdmin) return;
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'room_' + activeRoom), {
            pin: adminPin, action: 'update_room', roomId: activeRoom,
            targetId: activeRoom, createdAt: serverTimestamp()
          });
          batch.set(doc(db, 'rooms', activeRoom), {
            roomId: activeRoom,
            announcement: (senderName + ': ' + body).trim().slice(0, 400),
            announcementBy: nickname || 'Admin',
            updatedAt: serverTimestamp()
          });
          await batch.commit();
        };

        const handleSaveBanner = async (e) => {
          e.preventDefault();
          if (!isAdmin) return;
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'room_' + activeRoom), {
            pin: adminPin, action: 'update_room', roomId: activeRoom,
            targetId: activeRoom, createdAt: serverTimestamp()
          });
          batch.set(doc(db, 'rooms', activeRoom), {
            roomId: activeRoom,
            announcement: bannerDraft.trim().slice(0, 400),
            announcementBy: nickname || 'Admin',
            updatedAt: serverTimestamp()
          });
          await batch.commit();
          setBannerSavedMsg(true);
          setTimeout(() => setBannerSavedMsg(false), 2000);
        };

        const handleAdminSendMessage = async (e) => {
          e.preventDefault();
          if (!isAdmin || sendingAdminMsg) return;
          const clean = adminMsgDraft.trim().slice(0, 500);
          if (!clean) return;
          setSendingAdminMsg(true);
          try {
            const senderNick = (nickname && nickname.trim().length >= 2) ? nickname.trim().slice(0, 24) : 'Admin';
            const batch = writeBatch(db);
            const msgRef = doc(collection(db, 'rooms', activeRoom, 'messages'));
            batch.set(doc(db, 'adminAudit', msgRef.id), {
              pin: adminPin, action: 'admin_post', roomId: activeRoom,
              targetId: msgRef.id, createdAt: serverTimestamp()
            });
            batch.set(msgRef, {
              roomId: activeRoom, nickname: senderNick, text: clean, type: 'text', clientId,
              isAdmin: true, dayKey: getIstDayKey(), createdAt: serverTimestamp()
            });
            await withWriteTimeout(batch.commit());
            setAdminMsgDraft('');
            setAdminMsgSent(true);
            setTimeout(() => setAdminMsgSent(false), 2000);
          } finally {
            setSendingAdminMsg(false);
          }
        };

        const handleUnlockAdmin = async (e) => {
          e.preventDefault();
          setPinError('');
          const trimmed = pinInput.trim();
          if (!/^[0-9]{4,12}$/.test(trimmed)) { setPinError(t.pinFormatError); return; }
          try {
            await setDoc(doc(db, 'adminAudit', 'verify_' + clientId), {
              pin: trimmed, action: 'verify', roomId: 'kerala',
              targetId: 'verify', createdAt: serverTimestamp()
            });
            sessionStorage.setItem('dlkl_admin_pin', trimmed);
            setAdminPin(trimmed);
            setPinInput('');
          } catch {
            setPinError(t.adminWrongPin);
          }
        };

        const handleChangePin = async (e) => {
          e.preventDefault();
          if (!isAdmin) return;
          setNewPinError('');
          setNewPinMsg('');
          const trimmed = newPinInput.trim();
          if (!/^[0-9]{4,12}$/.test(trimmed)) { setNewPinError(t.pinFormatError); return; }
          try {
            const batch = writeBatch(db);
            batch.set(doc(db, 'adminAudit', 'pin_change'), {
              pin: adminPin, action: 'change_pin', roomId: 'kerala',
              targetId: 'settings', createdAt: serverTimestamp()
            });
            batch.set(doc(db, 'adminConfig', 'settings'), {
              pin: trimmed, updatedAt: serverTimestamp()
            });
            await batch.commit();
            sessionStorage.setItem('dlkl_admin_pin', trimmed);
            setAdminPin(trimmed);
            setNewPinInput('');
            setNewPinMsg(t.pinUpdatedMsg);
          } catch {
            setNewPinError(t.adminWrongPin);
          }
        };

        const handleAddLeaderboard = async (e) => {
          e.preventDefault();
          if (!isAdmin) return;
          const clean = lbNick.trim().replace(/\\s+/g, ' ').slice(0, 24);
          if (clean.length < 2) { setLbError(t.nicknameError); return; }
          setLbError('');
          const score = (lbChecks.kerala ? 1 : 0) + (lbChecks.dear1pm ? 1 : 0) + (lbChecks.dear6pm ? 1 : 0) + (lbChecks.dear8pm ? 1 : 0);
          const batch = writeBatch(db);
          const ref = doc(collection(db, 'community', 'global', 'leaderboard'));
          batch.set(doc(db, 'adminAudit', 'lb_add_' + ref.id), {
            pin: adminPin, action: 'leaderboard_write', roomId: 'kerala',
            targetId: ref.id, createdAt: serverTimestamp()
          });
          batch.set(ref, {
            nickname: clean,
            kerala: lbChecks.kerala, dear1pm: lbChecks.dear1pm, dear6pm: lbChecks.dear6pm, dear8pm: lbChecks.dear8pm,
            score, updatedBy: nickname.trim().slice(0, 24) || 'Admin',
            createdAt: serverTimestamp(), updatedAt: serverTimestamp()
          });
          await batch.commit();
          setLbNick('');
          setLbChecks({ kerala: true, dear1pm: false, dear6pm: false, dear8pm: false });
        };

        const handleUpdateLeaderboard = async (entry, patch) => {
          if (!isAdmin) return;
          const nextNick = patch.nickname !== undefined ? patch.nickname.trim().slice(0, 24) : entry.nickname;
          const kerala = patch.kerala !== undefined ? patch.kerala : Boolean(entry.kerala);
          const dear1pm = patch.dear1pm !== undefined ? patch.dear1pm : Boolean(entry.dear1pm);
          const dear6pm = patch.dear6pm !== undefined ? patch.dear6pm : Boolean(entry.dear6pm);
          const dear8pm = patch.dear8pm !== undefined ? patch.dear8pm : Boolean(entry.dear8pm);
          const score = (kerala ? 1 : 0) + (dear1pm ? 1 : 0) + (dear6pm ? 1 : 0) + (dear8pm ? 1 : 0);
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'lb_upd_' + entry.id), {
            pin: adminPin, action: 'leaderboard_write', roomId: 'kerala',
            targetId: entry.id, createdAt: serverTimestamp()
          });
          batch.update(doc(db, 'community', 'global', 'leaderboard', entry.id), {
            nickname: nextNick, kerala, dear1pm, dear6pm, dear8pm, score,
            updatedBy: nickname.trim().slice(0, 24) || 'Admin',
            updatedAt: serverTimestamp()
          });
          await batch.commit();
        };

        const handleDeleteLeaderboard = async (entryId) => {
          if (!isAdmin) return;
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'lb_del_' + entryId), {
            pin: adminPin, action: 'leaderboard_delete', roomId: 'kerala',
            targetId: entryId, createdAt: serverTimestamp()
          });
          batch.delete(doc(db, 'community', 'global', 'leaderboard', entryId));
          await batch.commit();
        };

        const handleMuteUser = async (targetNick, targetCid, reason) => {
          if (!isAdmin) return;
          const clean = (targetNick || '').trim().replace(/\\s+/g, ' ').slice(0, 24);
          if (clean.length < 2) return;
          const norm = normalizeNick(clean);
          if (mutedUsers.some((m) => m.normalizedNickname === norm)) return;
          const batch = writeBatch(db);
          const ref = doc(collection(db, 'community', 'global', 'mutedUsers'));
          batch.set(doc(db, 'adminAudit', 'mute_' + ref.id), {
            pin: adminPin, action: 'mute_user', roomId: 'kerala',
            targetId: ref.id, createdAt: serverTimestamp()
          });
          batch.set(ref, {
            nickname: clean,
            normalizedNickname: norm,
            clientId: /^[a-zA-Z0-9_-]{8,64}$/.test(targetCid || '') ? targetCid : '',
            reason: (reason || '').trim().slice(0, 120),
            mutedBy: nickname.trim().slice(0, 24) || 'Admin',
            createdAt: serverTimestamp()
          });
          await batch.commit();
        };

        const handleUnmuteUser = async (muteId) => {
          if (!isAdmin) return;
          const batch = writeBatch(db);
          batch.set(doc(db, 'adminAudit', 'unmute_' + muteId), {
            pin: adminPin, action: 'unmute_user', roomId: 'kerala',
            targetId: muteId, createdAt: serverTimestamp()
          });
          batch.delete(doc(db, 'community', 'global', 'mutedUsers', muteId));
          await batch.commit();
        };

        const handleClearRoom = async () => {
          if (!isAdmin || clearingRoom) return;
          setClearingRoom(true);
          setClearSuccess('');
          try {
            while (true) {
              const snap = await getDocs(query(collection(db, 'rooms', clearRoomId, 'messages'), limit(200)));
              if (snap.empty) break;
              const batch = writeBatch(db);
              snap.docs.forEach((d) => {
                batch.set(doc(db, 'adminAudit', 'del_' + d.id), {
                  pin: adminPin, action: 'delete', roomId: clearRoomId,
                  targetId: d.id, createdAt: serverTimestamp()
                });
                batch.delete(d.ref);
              });
              await batch.commit();
              if (snap.size < 200) break;
            }
            setConfirmClear(false);
            setClearSuccess(t.roomClearedMsg);
          } finally {
            setClearingRoom(false);
          }
        };

        const formatTime = (ts) => {
          if (!ts || typeof ts.toDate !== 'function') return t.justNow;
          return ts.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        };

        const drawCols = [
          { key: 'kerala', label: t.keralaShort, cls: 'bg-teal-100 border-teal-300 text-teal-900' },
          { key: 'dear1pm', label: t.dear1pmShort, cls: 'bg-amber-100 border-amber-300 text-amber-950' },
          { key: 'dear6pm', label: t.dear6pmShort, cls: 'bg-indigo-100 border-indigo-300 text-indigo-900' },
          { key: 'dear8pm', label: t.dear8pmShort, cls: 'bg-emerald-100 border-emerald-300 text-emerald-900' }
        ];

        const renderMsgRow = ({ id, senderName, senderClientId, body, type, stickerId, stickerCategory, stickerValue, timeLabel, isOwn, isAdminSender, replyToId, replyToNickname, replyToText }) => {
          const senderMuted = mutedUsers.some((m) =>
            m.normalizedNickname === normalizeNick(senderName) || (senderClientId && m.clientId === senderClientId)
          );
          const sticker = resolveSticker({ stickerId, type, stickerCategory, stickerValue, text: body });
          return html\`
            <div key=\${id} data-msg-id=\${id} className=\${\`flex items-start gap-1.5 rounded-xl transition-all \${isOwn ? 'flex-row-reverse' : 'flex-row'} \${highlightedId === id ? 'ring-2 ring-amber-400 bg-amber-50/75 p-1 -m-1' : ''}\`}>
              <div className=\${\`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 \${isOwn ? \`\${activeRoomInfo.bubbleBgClass} border-white/60\` : getAvatarClass(senderName, isAdminSender)}\`}>
                \${getInitials(senderName)}
              </div>
              <div className=\${\`flex flex-col max-w-[88%] sm:max-w-[78%] \${isOwn ? 'items-end' : 'items-start'}\`}>
                \${sticker ? html\`
                  <div className=\${\`flex flex-col \${isOwn ? 'items-end' : 'items-start'}\`}>
                    <div className=\${\`flex flex-wrap items-center gap-1.5 text-[10px] leading-none mb-0.5 \${isOwn ? 'flex-row-reverse' : 'flex-row'}\`}>
                      <span className="font-bold text-slate-900 truncate max-w-[100px] sm:max-w-[160px]">\${senderName}\${isOwn ? \` (\${t.youLabel})\` : ''}</span>
                      \${isAdminSender && html\`<span title=\${t.adminTag} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[10px] font-extrabold tracking-wide shrink-0 shadow-2xs">🛡️ Admin</span>\`}
                      \${senderMuted && !isAdminSender && html\`<span className="px-1 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-bold">\${t.mutedBadge}</span>\`}
                      <span className="font-mono-tabular text-slate-400 shrink-0">\${timeLabel}</span>
                      <button type="button" onClick=\${() => { setReplyTarget({ id, nickname: senderName, text: sticker.label }); inputRef.current?.focus(); }}
                        className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-50 text-indigo-700">\${t.replyBtn}</button>
                    </div>
                    \${replyToId && replyToNickname && replyToText && html\`
                      <button type="button" onClick=\${() => handleScrollToMsg(replyToId)}
                        className="max-w-full text-left rounded-lg px-2 py-1 mb-0.5 text-[11px] leading-tight block bg-white border border-slate-200 text-slate-700">
                        <div className="font-bold text-[10px]">\${replyToNickname}</div>
                        <div className="line-clamp-1 text-[10px] opacity-90">\${replyToText}</div>
                      </button>
                    \`}
                    \${renderStickerCard(sticker)}
                  </div>
                \` : html\`
                  <div className=\${\`py-1.5 px-2.5 rounded-xl text-[12.5px] sm:text-[13px] leading-snug break-words shadow-xs \${isOwn ? \`\${activeRoomInfo.bubbleBgClass} rounded-tr-xs\` : isAdminSender ? 'bg-amber-50 border border-amber-300 text-slate-900 rounded-tl-xs' : 'bg-white border border-slate-200 text-slate-900 rounded-tl-xs'}\`}>
                    <div className="flex items-center justify-between gap-2 mb-0.5 text-[10px] leading-none">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className=\${\`font-bold truncate max-w-[92px] sm:max-w-[160px] \${isOwn ? 'text-white' : 'text-slate-900'}\`}>\${senderName}\${isOwn ? \` (\${t.youLabel})\` : ''}</span>
                        \${isAdminSender && html\`<span title=\${t.adminTag} className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[10px] font-extrabold tracking-wide shrink-0 shadow-2xs">🛡️ Admin</span>\`}
                        \${senderMuted && !isAdminSender && html\`<span className="px-1 py-0.5 rounded bg-rose-100 text-rose-800 text-[9px] font-bold">\${t.mutedBadge}</span>\`}
                        <span className=\${\`font-mono-tabular shrink-0 \${isOwn ? 'text-white/75' : 'text-slate-400'}\`}>\${timeLabel}</span>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick=\${() => handleCopyMsg(id, body)}
                          className=\${\`px-1.5 py-0.5 rounded text-[10px] font-semibold \${isOwn ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-600'}\`}>\${copiedMsgId === id ? t.copiedShortMsg : t.copyMsgBtn}</button>
                        <button type="button" onClick=\${() => { setReplyTarget({ id, nickname: senderName, text: body }); inputRef.current?.focus(); }}
                          className=\${\`px-1.5 py-0.5 rounded text-[10px] font-semibold \${isOwn ? 'bg-white/15 text-white' : 'bg-indigo-50 text-indigo-700'}\`}>\${t.replyBtn}</button>
                      </div>
                    </div>
                    \${replyToId && replyToNickname && replyToText && html\`
                      <button type="button" onClick=\${() => handleScrollToMsg(replyToId)}
                        className=\${\`w-full text-left rounded-lg px-2 py-1 mb-1 text-[11px] leading-tight block \${isOwn ? 'bg-white/15 border border-white/20 text-white' : 'bg-slate-100 border border-slate-200 text-slate-700'}\`}>
                        <div className="font-bold text-[10px]">\${replyToNickname}</div>
                        <div className="line-clamp-1 text-[10px] opacity-90">\${replyToText}</div>
                      </button>
                    \`}
                    <span>\${body}</span>
                  </div>
                \`}
              </div>
            </div>
          \`;
        };

        if (isAdminRoute) {
          return html\`
            <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
              <header className="sticky top-0 z-30 h-14 sm:h-16 bg-gradient-to-r from-indigo-900 via-indigo-800 to-teal-800 text-white px-3 sm:px-6 flex items-center justify-between gap-2 shadow-sm">
                <button type="button" onClick=\${handleExitAdminRoute} className="min-h-[38px] px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs sm:text-sm font-semibold whitespace-nowrap">
                  ← \${t.backToWebsiteBtn}
                </button>
                <div className="flex items-center gap-2 min-w-0">
                  \${renderBrandLogo('sm')}
                  <span className="font-extrabold text-sm sm:text-base truncate">\${t.adminPanelTitle}</span>
                </div>
                \${isAdmin ? html\`
                  <button type="button" onClick=\${() => { sessionStorage.removeItem('dlkl_admin_pin'); setAdminPin(''); }}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-amber-300 text-amber-950 text-xs font-extrabold whitespace-nowrap">
                    \${t.adminLockBtn}
                  </button>
                \` : html\`<div className="w-16"></div>\`}
              </header>

              \${!isAdmin ? html\`
                <main className="flex-1 flex items-center justify-center p-4">
                  <form onSubmit=\${handleUnlockAdmin} className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 shadow-md space-y-4">
                    <div>
                      <h1 className="text-lg font-extrabold text-slate-900">\${t.adminPanelTitle}</h1>
                      <p className="text-xs text-slate-500 mt-1">\${t.adminPanelSubtitle}</p>
                    </div>
                    <input type="password" inputMode="numeric" value=\${pinInput} onInput=\${(e) => { setPinInput(e.target.value); setPinError(''); }}
                      placeholder=\${t.adminPinPlaceholder} className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 text-sm" />
                    \${pinError && html\`<p className="text-xs text-rose-700 font-semibold">\${pinError}</p>\`}
                    <button type="submit" className="w-full min-h-[44px] rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-sm font-bold">\${t.adminUnlockBtn}</button>
                  </form>
                </main>
              \` : html\`
                <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-5 space-y-5">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    \${[
                      ['messages', t.adminMessagesTab],
                      ['polls', t.adminPollsTab],
                      ['leaderboard', t.adminLeaderboardTab],
                      ['users', t.adminUsersTab],
                      ['security', t.adminSecurityTab]
                    ].map(([tabKey, label]) => html\`
                      <button key=\${tabKey} type="button" onClick=\${() => setAdminTab(tabKey)}
                        className=\${\`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold border whitespace-nowrap shrink-0 \${adminTab === tabKey ? 'bg-gradient-to-r from-indigo-700 to-teal-700 border-indigo-700 text-white' : 'bg-white border-slate-200 text-slate-700'}\`}>
                        \${label}
                      </button>
                    \`)}
                  </div>

                  \${adminTab === 'messages' && html\`
                    <div className="space-y-4">
                      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                        <label className="block text-xs font-bold text-slate-600 uppercase">\${t.selectRoomLabel}</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          \${ROOM_ORDER.map((rid) => html\`
                            <button key=\${rid} type="button" onClick=\${() => setActiveRoom(rid)}
                              className=\${\`min-h-[40px] px-3 rounded-xl border text-xs font-bold \${activeRoom === rid ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}\`}>
                              \${t.rooms[rid].name}
                            </button>
                          \`)}
                        </div>
                      </div>

                      <form onSubmit=\${handleSaveBanner} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
                        <div className="font-bold text-sm text-slate-900">\${t.editBannerBtn} (\${activeRoomInfo.name})</div>
                        <textarea value=\${bannerDraft} onInput=\${(e) => setBannerDraft(e.target.value)} rows="2" maxLength="400"
                          placeholder=\${t.bannerPlaceholder} className="w-full rounded-xl border border-slate-300 p-2.5 text-sm" />
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] text-slate-500">\${t.bannerResetHint}</span>
                          <div className="flex items-center gap-2">
                            \${bannerSavedMsg && html\`<span className="text-xs font-bold text-emerald-700">✓ \${t.doneBtn}</span>\`}
                            <button type="submit" className="min-h-[38px] px-4 rounded-xl bg-indigo-700 text-white text-xs font-bold">\${t.saveBannerBtn}</button>
                          </div>
                        </div>
                      </form>

                      <form onSubmit=\${handleAdminSendMessage} className="bg-amber-50/70 border border-amber-300 rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[11px] font-extrabold shrink-0">🛡️ Admin</span>
                            <span className="font-bold text-sm text-slate-900 truncate">\${activeRoomInfo.name}</span>
                          </div>
                          \${adminMsgSent && html\`<span className="text-xs font-bold text-emerald-700">✓ \${t.doneBtn}</span>\`}
                        </div>
                        <div className="flex gap-2">
                          <input type="text" value=\${adminMsgDraft} onInput=\${(e) => setAdminMsgDraft(e.target.value)} maxLength="500"
                            placeholder=\${t.messagePlaceholder}
                            className="flex-1 min-h-[40px] px-3 rounded-xl bg-white border border-amber-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
                          <button type="submit" disabled=\${sendingAdminMsg || !adminMsgDraft.trim()}
                            className="min-h-[40px] px-4 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap disabled:opacity-60">
                            \${sendingAdminMsg ? t.sendingBtn : t.sendBtn}
                          </button>
                        </div>
                      </form>

                      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-slate-900">\${activeRoomInfo.name} (\${visibleMessages.length})</span>
                        </div>
                        \${visibleMessages.length === 0 ? html\`
                          <p className="text-xs text-slate-500 italic py-4 text-center">\${t.noLiveMessagesYet}</p>
                        \` : html\`
                          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                            \${[...visibleMessages].reverse().map((m) => {
                              const mSticker = resolveSticker(m);
                              return html\`
                              <div key=\${m.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 flex-wrap">
                                    <span>\${m.nickname}</span>
                                    \${m.isAdmin && html\`<span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-300 text-amber-950 border border-amber-400 text-[10px] font-extrabold">🛡️ Admin</span>\`}
                                    <span className="font-normal text-slate-400">\${formatTime(m.createdAt)}</span>
                                  </div>
                                  \${mSticker ? html\`<div className="mt-1">\${renderStickerCard(mSticker)}</div>\` : html\`<p className="text-xs text-slate-700 break-words">\${m.text}</p>\`}
                                </div>
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button type="button" onClick=\${() => handlePinMsg(m.nickname, mSticker ? mSticker.label : m.text)} className="px-2 py-1 rounded-lg bg-amber-100 text-amber-900 text-[11px] font-semibold">\${t.pinMessageBtn}</button>
                                  \${!m.isAdmin && html\`
                                    <button type="button" onClick=\${() => handleMuteUser(m.nickname, m.clientId || '', 'Muted by Admin')} className="px-2 py-1 rounded-lg bg-orange-100 text-orange-900 text-[11px] font-semibold">\${t.muteBtn}</button>
                                  \`}
                                  <button type="button" onClick=\${() => handleDelete(m.id)} className="px-2 py-1 rounded-lg bg-rose-100 text-rose-800 text-[11px] font-semibold">\${t.deleteMessageBtn}</button>
                                </div>
                              </div>
                            \`;})}
                          </div>
                        \`}
                      </div>

                      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                        <div className="font-bold text-sm text-slate-900">\${t.clearRoomTitle}</div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <select value=\${clearRoomId} onChange=\${(e) => { setClearRoomId(e.target.value); setConfirmClear(false); setClearSuccess(''); }}
                            className="flex-1 min-h-[40px] px-3 rounded-xl border border-slate-300 text-sm font-semibold">
                            \${ROOM_ORDER.map((rid) => html\`<option key=\${rid} value=\${rid}>\${t.rooms[rid].name}</option>\`)}
                          </select>
                          \${!confirmClear && html\`
                            <button type="button" onClick=\${() => { setConfirmClear(true); setClearSuccess(''); }}
                              className="min-h-[40px] px-4 rounded-xl bg-rose-600 text-white text-xs font-bold">\${t.clearRoomBtn}</button>
                          \`}
                        </div>
                        \${confirmClear && html\`
                          <div className="p-3 rounded-xl bg-rose-50 border border-rose-300 space-y-2">
                            <p className="text-xs font-semibold text-rose-900">\${t.clearRoomConfirmText}</p>
                            <div className="flex gap-2">
                              <button type="button" disabled=\${clearingRoom} onClick=\${handleClearRoom}
                                className="px-3 py-1.5 rounded-lg bg-rose-700 text-white text-xs font-bold">\${clearingRoom ? t.clearingRoomBtn : t.clearRoomConfirmBtn}</button>
                              <button type="button" onClick=\${() => setConfirmClear(false)}
                                className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-semibold">\${t.cancelBtn}</button>
                            </div>
                          </div>
                        \`}
                        \${clearSuccess && html\`<p className="text-xs font-semibold text-emerald-700">\${clearSuccess}</p>\`}
                      </div>
                    </div>
                  \`}

                  \${adminTab === 'polls' && html\`
                    <div className="space-y-4">
                      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                        <label className="block text-xs font-bold text-slate-600 uppercase">\${t.selectRoomLabel}</label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          \${ROOM_ORDER.map((rid) => html\`
                            <button key=\${rid} type="button" onClick=\${() => setActiveRoom(rid)}
                              className=\${\`min-h-[40px] px-3 rounded-xl border text-xs font-bold \${activeRoom === rid ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-700'}\`}>
                              \${t.rooms[rid].name}
                            </button>
                          \`)}
                        </div>
                      </div>

                      <form onSubmit=\${handleCreatePoll} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                        <h3 className="font-bold text-sm">\${t.createPollInRoomTitle}: \${activeRoomInfo.name}</h3>
                        <input type="text" value=\${pollQuestion} onInput=\${(e) => setPollQuestion(e.target.value)} maxLength="160"
                          placeholder=\${t.pollQuestionPlaceholder} className="w-full min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm" />
                        \${pollOptions.map((opt, idx) => html\`
                          <div key=\${idx} className="flex gap-2">
                            <input type="text" value=\${opt} onInput=\${(e) => setPollOptions((p) => p.map((v, i) => i === idx ? e.target.value : v))}
                              maxLength="60" placeholder=\${\`\${t.pollOptionPlaceholder} \${idx + 1}\`} className="flex-1 min-h-[40px] px-3 rounded-xl border border-slate-300 text-sm" />
                            \${pollOptions.length > 2 && html\`
                              <button type="button" onClick=\${() => setPollOptions((p) => p.filter((_, i) => i !== idx))} className="px-3 rounded-xl border border-slate-200 text-xs">\${t.removeOptionBtn}</button>
                            \`}
                          </div>
                        \`)}
                        \${pollOptions.length < 4 && html\`
                          <button type="button" onClick=\${() => setPollOptions((p) => [...p, ''])} className="text-xs font-semibold text-teal-700">+ \${t.addOptionBtn}</button>
                        \`}
                        \${pollError && html\`<p className="text-xs text-rose-700 font-semibold">\${pollError}</p>\`}
                        <button type="submit" className="min-h-[42px] px-5 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-sm font-bold">\${t.publishPollBtn}</button>
                      </form>

                      <div className="space-y-2">
                        \${polls.map((p) => html\`
                          <div key=\${p.id} className="bg-white border border-slate-200 rounded-2xl p-3 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <div className="font-bold text-sm text-slate-900 truncate">\${p.question}</div>
                              <div className="text-xs text-slate-500">\${(p.options || []).join(' · ')}</div>
                            </div>
                            <button type="button" onClick=\${() => handleDeletePoll(p.id)} className="px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold shrink-0">\${t.deletePollBtn}</button>
                          </div>
                        \`)}
                      </div>
                    </div>
                  \`}

                  \${adminTab === 'leaderboard' && html\`
                    <div className="space-y-4">
                      <form onSubmit=\${handleAddLeaderboard} className="bg-amber-50/80 border border-amber-300 rounded-2xl p-4 space-y-3">
                        <h3 className="text-sm font-bold text-amber-950">\${t.addChampionTitle}</h3>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input type="text" value=\${lbNick} onInput=\${(e) => { setLbNick(e.target.value); setLbError(''); }} maxLength="24"
                            placeholder=\${t.championNicknamePlaceholder} className="flex-1 min-h-[40px] px-3 rounded-xl bg-white border border-amber-300 text-sm" />
                          <button type="submit" className="min-h-[40px] px-4 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-xs sm:text-sm font-bold whitespace-nowrap">+ \${t.addChampionBtn}</button>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          \${drawCols.map((col) => html\`
                            <button key=\${col.key} type="button" onClick=\${() => setLbChecks((p) => ({ ...p, [col.key]: !p[col.key] }))}
                              className=\${\`min-h-[36px] px-2.5 rounded-xl border text-xs font-bold \${lbChecks[col.key] ? 'bg-emerald-600 border-emerald-700 text-white' : 'bg-white border-amber-200 text-slate-600'}\`}>
                              \${lbChecks[col.key] ? '✓ ' : '— '}\${col.label}
                            </button>
                          \`)}
                        </div>
                        \${lbError && html\`<p className="text-xs text-rose-700 font-semibold">\${lbError}</p>\`}
                      </form>

                      <div className="space-y-2.5">
                        \${leaderboard.map((entry, idx) => {
                          const isChampion = entry.score === 4;
                          const isEd = lbEditId === entry.id;
                          return html\`
                            <article key=\${entry.id} className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <span className="font-bold text-xs font-mono-tabular text-slate-500">#\${idx + 1}</span>
                                  \${isEd ? html\`
                                    <div className="flex items-center gap-1.5">
                                      <input type="text" value=\${lbEditNick} onInput=\${(e) => setLbEditNick(e.target.value)} maxLength="24" className="w-36 px-2 py-1 rounded-lg border border-indigo-400 text-xs" />
                                      <button type="button" onClick=\${async () => { if (lbEditNick.trim().length >= 2) { await handleUpdateLeaderboard(entry, { nickname: lbEditNick.trim() }); setLbEditId(null); } }} className="px-2 py-1 rounded-lg bg-indigo-700 text-white text-[11px] font-bold">\${t.saveChampionBtn}</button>
                                      <button type="button" onClick=\${() => setLbEditId(null)} className="px-2 py-1 rounded-lg bg-slate-100 text-xs">✕</button>
                                    </div>
                                  \` : html\`<span className="font-bold text-sm text-slate-900">\${entry.nickname} (\${entry.score || 0}/4)</span>\`}
                                </div>
                                \${!isEd && html\`
                                  <div className="flex items-center gap-1.5">
                                    <button type="button" onClick=\${() => { setLbEditId(entry.id); setLbEditNick(entry.nickname); }} className="px-2 py-1 rounded-lg bg-slate-100 text-[11px] font-semibold">\${t.editChampionBtn}</button>
                                    <button type="button" onClick=\${() => handleDeleteLeaderboard(entry.id)} className="px-2 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-semibold">\${t.removeChampionBtn}</button>
                                  </div>
                                \`}
                              </div>
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                \${drawCols.map((col) => {
                                  const ok = Boolean(entry[col.key]);
                                  return html\`
                                    <button key=\${col.key} type="button" onClick=\${() => handleUpdateLeaderboard(entry, { [col.key]: !ok })}
                                      className=\${\`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-between cursor-pointer \${ok ? col.cls + ' font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}\`}>
                                      <span className="truncate">\${col.label}</span>
                                      <span>\${ok ? '✓' : '—'}</span>
                                    </button>
                                  \`;
                                })}
                              </div>
                            </article>
                          \`;
                        })}
                      </div>
                    </div>
                  \`}

                  \${adminTab === 'users' && html\`
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                      <div className="text-sm font-bold text-slate-900">\${t.mutedUsersTitle}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input type="text" value=\${muteNickInput} onInput=\${(e) => { setMuteNickInput(e.target.value); setMuteFormError(''); }} maxLength="24"
                          placeholder=\${t.muteNicknamePlaceholder} className="min-h-[40px] px-3 rounded-xl border border-slate-300 text-sm" />
                        <input type="text" value=\${muteReasonInput} onInput=\${(e) => setMuteReasonInput(e.target.value)} maxLength="120"
                          placeholder=\${t.muteReasonPlaceholder} className="min-h-[40px] px-3 rounded-xl border border-slate-300 text-sm" />
                      </div>
                      \${muteFormError && html\`<p className="text-xs text-rose-600">\${muteFormError}</p>\`}
                      <button type="button" onClick=\${async () => {
                        const clean = muteNickInput.trim();
                        if (clean.length < 2) { setMuteFormError(t.nicknameError); return; }
                        if (mutedUsers.some((m) => m.normalizedNickname === normalizeNick(clean))) { setMuteFormError(t.alreadyMutedMsg); return; }
                        await handleMuteUser(clean, '', muteReasonInput);
                        setMuteNickInput(''); setMuteReasonInput('');
                      }} className="min-h-[38px] px-4 rounded-xl bg-rose-600 text-white text-xs font-bold">\${t.muteUserBtn}</button>

                      \${mutedUsers.length === 0 ? html\`<p className="text-xs text-slate-500 italic">\${t.noMutedUsersMsg}</p>\` : html\`
                        <div className="space-y-1.5">
                          \${mutedUsers.map((mu) => html\`
                            <div key=\${mu.id} className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs">
                              <div className="min-w-0">
                                <div className="font-bold text-slate-900 truncate">\${mu.nickname}</div>
                                \${mu.reason && html\`<div className="text-[11px] text-rose-700 truncate">\${mu.reason}</div>\`}
                              </div>
                              <button type="button" onClick=\${() => handleUnmuteUser(mu.id)} className="px-2.5 py-1 rounded-lg bg-white border border-rose-300 text-rose-800 font-semibold">\${t.unmuteUserBtn}</button>
                            </div>
                          \`)}
                        </div>
                      \`}
                    </div>
                  \`}

                  \${adminTab === 'security' && html\`
                    <form onSubmit=\${handleChangePin} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                      <div className="text-sm font-bold text-slate-900">\${t.changePinTitle}</div>
                      <div className="flex gap-2">
                        <input type="password" inputMode="numeric" value=\${newPinInput} onInput=\${(e) => setNewPinInput(e.target.value)} maxLength="12"
                          placeholder=\${t.newPinPlaceholder} className="flex-1 min-h-[42px] px-3 rounded-xl border border-slate-300 text-sm" />
                        <button type="submit" className="min-h-[42px] px-4 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-semibold">\${t.updatePinBtn}</button>
                      </div>
                      \${newPinError && html\`<p className="text-xs text-rose-600">\${newPinError}</p>\`}
                      \${newPinMsg && html\`<p className="text-xs text-emerald-700">\${newPinMsg}</p>\`}
                    </form>
                  \`}
                </main>
              \`}
            </div>
          \`;
        }

        return html\`
          <div className="min-h-screen bg-slate-50 text-slate-900">
            \${view === 'lobby' && html\`
              <div className="min-h-screen flex flex-col">
                <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-2">
                  <div onClick=\${handleDiscreetLogoTap} className="flex items-center gap-2 min-w-0 select-none">
                    \${renderBrandLogo('sm')}
                    <span className="font-bold text-sm sm:text-lg truncate">\${t.appShortTitle}</span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="relative shrink-0" ref=\${langMenuRef}>
                      <button type="button" onClick=\${() => setLangMenuOpen((p) => !p)}
                        aria-haspopup="menu" aria-expanded=\${langMenuOpen} aria-label="Language"
                        className="min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                        <span>🌐 Language</span>
                        <span className="text-[10px] text-slate-500">\${langMenuOpen ? '▲' : '▼'}</span>
                      </button>
                      \${langMenuOpen && html\`
                        <div role="menu" aria-label="Language" className="absolute right-0 mt-1.5 w-44 rounded-2xl bg-white border border-slate-200 shadow-xl py-1.5 z-50">
                          \${LANG_OPTIONS.map(([code, label]) => {
                            const active = lang === code;
                            return html\`
                              <button key=\${code} type="button" role="menuitemradio" aria-checked=\${active}
                                onClick=\${() => { setLang(code); setLangMenuOpen(false); }}
                                className=\${\`w-full min-h-[38px] px-3.5 py-1.5 text-left text-xs sm:text-sm flex items-center justify-between gap-2 \${active ? 'bg-indigo-50 text-indigo-800 font-bold' : 'text-slate-700 hover:bg-slate-50 font-medium'}\`}>
                                <span>\${label}</span>
                                \${active && html\`<span className="text-indigo-700 font-bold">✓</span>\`}
                              </button>
                            \`;
                          })}
                        </div>
                      \`}
                    </div>
                    <button type="button" onClick=\${() => setLobbyTab(lobbyTab === 'leaderboard' ? 'rooms' : 'leaderboard')}
                      className=\${\`min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-bold border whitespace-nowrap \${lobbyTab === 'leaderboard' ? 'bg-amber-300 border-amber-400 text-amber-950' : 'bg-amber-50 border-amber-200 text-amber-900'}\`}>
                      <span>🏆</span>
                      <span className="hidden md:inline"> \${t.leaderboardBtn}</span>
                    </button>
                    <button type="button" onClick=\${() => handleShare()}
                      className="min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-300 text-slate-800 whitespace-nowrap" title=\${t.shareSiteBtn}>
                      <span>\${shareCopied ? '✓' : '↗'}</span>
                      <span className="hidden lg:inline"> \${shareCopied ? t.shareCopiedMsg : t.shareSiteBtn}</span>
                    </button>
                    <button type="button" onClick=\${() => { setNickDraft(nickname); setShowSettings(true); }}
                      className="min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap bg-white border-slate-300 text-slate-800">
                      \${t.settingsBtn}
                    </button>
                  </div>
                </header>

                <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-6 py-5 space-y-6">
                  <section className="rounded-3xl bg-gradient-to-r from-indigo-700 via-indigo-800 to-teal-700 text-white p-5 sm:p-8 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      \${renderBrandLogo('lg')}
                      <div className="min-w-0">
                        <h1 className="text-xl sm:text-3xl font-bold">\${t.lobbyHeroTitle}</h1>
                        <p className="text-sm text-indigo-100 mt-1">\${t.lobbyHeroSubtitle}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button type="button" onClick=\${() => { setNickDraft(nickname); setShowSettings(true); }}
                        className="min-h-[42px] px-4 py-2 rounded-2xl bg-amber-300 text-amber-950 text-sm font-bold whitespace-nowrap">
                        \${nickname ? \`\${t.nicknameLabel}: \${nickname}\` : t.setNicknameBtn}
                      </button>
                      <button type="button" onClick=\${() => setShowAddToHome(true)}
                        className="min-h-[42px] px-4 py-2 rounded-2xl bg-white/15 text-white text-sm font-semibold whitespace-nowrap">
                        📱 \${t.addToHomeBtn}
                      </button>
                      <button type="button" onClick=\${() => handleShare()}
                        className="min-h-[42px] px-4 py-2 rounded-2xl bg-white/15 text-white text-sm font-semibold whitespace-nowrap">
                        \${shareCopied ? t.shareCopiedMsg : t.shareSiteBtn}
                      </button>
                    </div>
                  </section>

                  <div className="inline-flex items-center p-1 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <button type="button" onClick=\${() => setLobbyTab('rooms')}
                      className=\${\`min-h-[38px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap \${lobbyTab === 'rooms' ? 'bg-gradient-to-r from-indigo-700 to-teal-700 text-white' : 'text-slate-600'}\`}>
                      \${t.roomsTabBtn}
                    </button>
                    <button type="button" onClick=\${() => setLobbyTab('leaderboard')}
                      className=\${\`min-h-[38px] px-4 py-1.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap \${lobbyTab === 'leaderboard' ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-amber-950' : 'text-slate-700'}\`}>
                      🏆 \${t.leaderboardBtn} \${leaderboard.length > 0 ? \`(\${leaderboard.length})\` : ''}
                    </button>
                  </div>

                  \${lobbyTab === 'leaderboard' ? html\`
                    <section className="space-y-4">
                      <div className="rounded-3xl bg-gradient-to-r from-amber-500 via-amber-600 to-indigo-800 text-white p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h2 className="text-lg sm:text-2xl font-extrabold">\${t.leaderboardTitle}</h2>
                          <p className="text-xs sm:text-sm text-amber-50/95 mt-0.5">\${t.leaderboardSubtitle}</p>
                        </div>
                        <span className="px-3 py-1.5 rounded-xl bg-amber-300 text-amber-950 text-xs font-extrabold self-start sm:self-center whitespace-nowrap">👑 \${t.championBadge}</span>
                      </div>

                      <div className="bg-white border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">🏆 \${t.top3OverviewTitle}</h3>
                          <span className="px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-extrabold font-mono-tabular">
                            👑 \${leaderboard.filter((e) => e.score === 4).length} \${t.champions4of4CountLabel}
                          </span>
                        </div>
                        \${leaderboard.length > 0 && html\`
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            \${leaderboard.slice(0, 3).map((entry, idx) => {
                              const isChampion = entry.score === 4;
                              return html\`
                                <div key=\${entry.id}
                                  className=\${\`rounded-xl border p-3 flex items-center justify-between gap-2 \${isChampion ? 'bg-gradient-to-br from-amber-50 to-amber-100/70 border-amber-300' : 'bg-slate-50 border-slate-200'}\`}>
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className=\${\`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold font-mono-tabular shrink-0 \${isChampion ? 'bg-amber-400 text-amber-950' : idx === 0 ? 'bg-indigo-700 text-white' : 'bg-slate-200 text-slate-800'}\`}>
                                      \${isChampion ? '👑' : '#' + (idx + 1)}
                                    </span>
                                    <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">\${entry.nickname}</span>
                                  </div>
                                  <span className=\${\`px-2 py-0.5 rounded-lg text-[11px] font-extrabold font-mono-tabular shrink-0 \${isChampion ? 'bg-amber-300 text-amber-950' : 'bg-indigo-100 text-indigo-800'}\`}>\${entry.score || 0}/4</span>
                                </div>
                              \`;
                            })}
                          </div>
                        \`}
                        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 leading-relaxed">
                          <div className="font-bold text-slate-800 mb-0.5">\${t.leaderboardHowItWorksTitle}</div>
                          <p>\${t.leaderboardHowItWorksBody}</p>
                        </div>
                      </div>

                      \${leaderboard.length === 0 ? html\`
                        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
                          <p className="text-sm font-bold text-slate-800">\${t.leaderboardEmptyTitle}</p>
                          <p className="text-xs text-slate-500 mt-1">\${t.leaderboardEmptySubtitle}</p>
                        </div>
                      \` : html\`
                        <div className="space-y-2.5">
                          \${leaderboard.map((entry, idx) => {
                            const isChampion = entry.score === 4;
                            return html\`
                              <article key=\${entry.id} className=\${\`rounded-2xl border p-3.5 sm:p-4 \${isChampion ? 'bg-gradient-to-r from-amber-50 via-white to-amber-50 border-amber-300 shadow-sm' : 'bg-white border-slate-200 shadow-xs'}\`}>
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div className=\${\`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold font-mono-tabular shrink-0 \${isChampion ? 'bg-amber-400 text-amber-950' : idx === 0 ? 'bg-indigo-700 text-white' : 'bg-slate-100 text-slate-700'}\`}>
                                      \${isChampion ? '👑' : '#' + (idx + 1)}
                                    </div>
                                    <div className=\${\`w-9 h-9 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 \${getAvatarClass(entry.nickname, isChampion)}\`}>
                                      \${getInitials(entry.nickname)}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                                      <span className="text-sm sm:text-base font-bold text-slate-900 truncate">\${entry.nickname}</span>
                                      \${isChampion && html\`<span className="px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-extrabold whitespace-nowrap">👑 \${t.championBadge}</span>\`}
                                    </div>
                                  </div>
                                  <span className=\${\`px-2.5 py-1 rounded-xl text-xs font-extrabold font-mono-tabular \${isChampion ? 'bg-amber-400 text-amber-950' : entry.score >= 3 ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-100 text-slate-800'}\`}>\${entry.score || 0}/4 \${t.scoreLabel}</span>
                                </div>
                                <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                                  \${drawCols.map((col) => {
                                    const ok = Boolean(entry[col.key]);
                                    return html\`
                                      <div key=\${col.key}
                                        className=\${\`px-2.5 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center justify-between \${ok ? col.cls + ' font-bold' : 'bg-slate-50 border-slate-200 text-slate-400'}\`}>
                                        <span className="truncate">\${col.label}</span>
                                        <span>\${ok ? '✓' : '—'}</span>
                                      </div>
                                    \`;
                                  })}
                                </div>
                              </article>
                            \`;
                          })}
                        </div>
                      \`}
                    </section>
                  \` : html\`
                    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      \${ROOM_ORDER.map((rid) => {
                        const r = t.rooms[rid];
                        const count = r.activeCount + (nickname.trim().length >= 2 ? 1 : 0);
                        const isKeralaRec = lang === 'ml' && rid === 'kerala';
                        const isDearRec = (lang === 'bn' || lang === 'ta') && rid !== 'kerala';
                        const isRecommended = isKeralaRec || isDearRec;
                        return html\`
                          <div key=\${rid} onClick=\${() => { setActiveRoom(rid); setView('room'); }}
                            className=\${\`bg-white rounded-3xl overflow-hidden hover:shadow-md transition-all cursor-pointer flex flex-col \${isKeralaRec ? 'border-2 border-teal-500 ring-2 ring-teal-400/35 shadow-md' : isDearRec ? 'border-2 border-amber-400 ring-2 ring-amber-300/40 shadow-md' : 'border border-slate-200 shadow-xs'}\`}>
                            <div className=\${\`relative overflow-hidden bg-gradient-to-br \${r.gradientClass} px-4 pt-9 pb-5 text-white text-center flex flex-col items-center justify-center\`}>
                              \${renderBannerBackdrop(rid)}
                              \${isRecommended && html\`
                                <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-extrabold shadow-xs whitespace-nowrap max-w-[62%] truncate">
                                  ★ \${isKeralaRec ? t.recommendedKeralaBadge : t.recommendedDearBadge}
                                </span>
                              \`}
                              <span className="absolute top-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full bg-white/20 text-[11px] font-semibold font-mono-tabular">\${count} \${t.onlineLabel}</span>
                              <div className="relative z-10 flex items-center justify-center gap-2">
                                \${renderBannerIcon(rid)}
                                <h3 className="text-2xl sm:text-3xl lg:text-2xl xl:text-3xl font-extrabold uppercase tracking-tight leading-tight text-white drop-shadow">\${ROOM_BANNER_TITLES[rid]}</h3>
                              </div>
                              <span className="relative z-10 mt-2 text-xs font-semibold text-white/95 font-mono-tabular">\${lang === 'en' ? r.drawLabel : \`\${r.name} · \${r.drawLabel}\`}</span>
                            </div>
                            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                              <p className="text-xs text-slate-600">\${r.groupSubtitle}</p>
                              <div className=\${\`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold text-center \${r.bubbleBgClass}\`}>\${t.enterGroupBtn}</div>
                            </div>
                          </div>
                        \`;
                      })}
                    </section>
                  \`}

                  <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">🕒 \${t.scheduleCardTitle}</h3>
                      <span className="text-xs text-slate-500">\${t.scheduleCardSubtitle}</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      \${['dear_1pm', 'kerala', 'dear_6pm', 'dear_8pm'].map((rid) => {
                        const r = t.rooms[rid];
                        const timeText = rid === 'dear_1pm' ? '1:00 PM' : rid === 'kerala' ? '3:00 PM' : rid === 'dear_6pm' ? '6:00 PM' : '8:00 PM';
                        return html\`
                          <button key=\${rid} type="button" onClick=\${() => { setActiveRoom(rid); setView('room'); }}
                            className=\${\`text-left rounded-xl border p-3 transition-all hover:shadow-xs flex items-center justify-between gap-2 \${r.softBgClass}\`}>
                            <div className="min-w-0">
                              <div className=\${\`text-xs font-extrabold font-mono-tabular \${r.accentTextClass}\`}>\${timeText} IST</div>
                              <div className="text-xs sm:text-sm font-bold text-slate-900 truncate mt-0.5">\${r.name}</div>
                              <div className="text-[11px] text-slate-600 truncate">\${r.drawLabel}</div>
                            </div>
                            <span className="text-[11px] font-bold text-indigo-700 shrink-0">\${t.scheduleOpenRoomHint} →</span>
                          </button>
                        \`;
                      })}
                    </div>
                  </section>

                  <footer className="bg-white border border-slate-200 rounded-2xl p-4 text-xs text-slate-600 leading-relaxed space-y-2">
                    <div>
                      <strong className="text-slate-800">\${t.footerDisclaimerTitle}: </strong>
                      \${t.footerDisclaimerText}
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px] text-slate-400">
                      <span>\${t.dailyResetNote}</span>
                      <button type="button" onClick=\${handleOpenAdminRoute}
                        className=\${\`inline-flex items-center gap-1 whitespace-nowrap cursor-pointer \${isAdmin ? 'px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 font-bold' : 'text-slate-400 hover:text-slate-600'}\`}>
                        <span>🔒 \${isAdmin ? 'Admin Mode' : 'Admin'}</span>
                      </button>
                    </div>
                  </footer>

                  <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
                    <button type="button" onClick=\${() => setSeoExpanded((p) => !p)} className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 truncate">\${t.seoInfoTitle}</h3>
                        <p className="text-xs text-slate-500 truncate">\${t.seoInfoSubtitle}</p>
                      </div>
                      <span className="text-slate-500 font-bold text-xs shrink-0">\${seoExpanded ? '▲' : '▼'}</span>
                    </button>
                    \${seoExpanded && html\`
                      <div className="px-4 pb-4 pt-3 border-t border-slate-100 space-y-4 text-xs text-slate-600 leading-relaxed">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-bold text-slate-800 mb-1">\${t.seoInfoRoomsTitle}</h4>
                            <p>\${t.seoInfoRoomsBody}</p>
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-800 mb-1">\${t.seoInfoRulesTitle}</h4>
                            <p>\${t.seoInfoRulesBody}</p>
                          </div>
                        </div>
                        <div className="pt-3 border-t border-slate-100 space-y-2.5">
                          <h4 className="font-bold text-slate-900">\${t.seoFaqTitle}</h4>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                              <div className="font-bold text-slate-800">\${t.seoFaq1Q}</div>
                              <p>\${t.seoFaq1A}</p>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                              <div className="font-bold text-slate-800">\${t.seoFaq2Q}</div>
                              <p>\${t.seoFaq2A}</p>
                            </div>
                            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-1">
                              <div className="font-bold text-slate-800">\${t.seoFaq3Q}</div>
                              <p>\${t.seoFaq3A}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    \`}
                  </section>
                </main>
              </div>
            \`}

            \${view === 'room' && html\`
              <div className="fixed inset-0 z-30 flex flex-col bg-slate-50">
                <header className=\${\`shrink-0 bg-gradient-to-r \${activeRoomInfo.gradientClass} text-white px-3 sm:px-5 h-14 flex items-center justify-between gap-2 shadow-sm\`}>
                  <div className="flex items-center gap-2 min-w-0">
                    <button type="button" onClick=\${() => setView('lobby')}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-semibold shrink-0">
                      ← \${t.backBtn}
                    </button>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm sm:text-base truncate">\${activeRoomInfo.name}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-semibold font-mono-tabular whitespace-nowrap">\${activeCount} \${t.onlineLabel}</span>
                      </div>
                      <p className="text-[10px] text-white/90 truncate">\${activeRoomInfo.drawLabel} · \${activeRoomInfo.groupSubtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    \${isAdmin && html\`
                      <button type="button" onClick=\${handleOpenAdminRoute} title=\${t.adminPanelTitle}
                        className="min-h-[36px] px-2.5 py-1 rounded-xl bg-amber-300 text-amber-950 text-xs font-extrabold shrink-0 whitespace-nowrap">
                        🛡️ Admin
                      </button>
                    \`}
                    <button type="button" onClick=\${() => { setView('lobby'); setLobbyTab('leaderboard'); }}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl bg-white/15 text-white text-xs font-semibold shrink-0" title=\${t.leaderboardBtn}>
                      🏆<span className="hidden lg:inline"> \${t.leaderboardBtn}</span>
                    </button>
                    <button type="button" onClick=\${() => handleShare(activeRoomInfo.name)}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl bg-white/15 text-white text-xs font-semibold shrink-0" title=\${t.shareRoomBtn}>
                      \${shareCopied ? '✓' : '↗'}<span className="hidden lg:inline"> \${shareCopied ? t.shareCopiedMsg : t.shareRoomBtn}</span>
                    </button>
                    <button type="button" onClick=\${() => { setNickDraft(nickname); setShowSettings(true); }}
                      className="min-h-[36px] px-2.5 py-1 rounded-xl text-xs font-semibold shrink-0 bg-white text-slate-900">
                      \${t.settingsBtn}
                    </button>
                  </div>
                </header>

                <div className="shrink-0 bg-amber-50 border-b border-amber-200 px-3 sm:px-5 py-1.5">
                  <div className="max-w-5xl mx-auto">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-amber-900 truncate">\${t.pinnedBannerTitle}</span>
                      <span className="px-1.5 py-0.5 rounded-md bg-amber-100/80 text-[10px] font-medium text-amber-800 whitespace-nowrap">\${t.dailyResetNote}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-amber-950 line-clamp-1">\${announcement || activeRoomInfo.defaultRule}</p>
                  </div>
                </div>

                <div className="shrink-0 bg-white border-b border-slate-200 px-2.5 sm:px-5 py-1.5">
                  <div className="max-w-5xl mx-auto flex items-center gap-2">
                    <div className="relative flex-1 min-w-0">
                      <input type="text" value=\${searchQuery} onInput=\${(e) => setSearchQuery(e.target.value)}
                        placeholder=\${t.searchPlaceholder} aria-label=\${t.searchPlaceholder}
                        className="w-full h-8 pl-3 pr-8 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-600" />
                      \${searchQuery && html\`
                        <button type="button" onClick=\${() => setSearchQuery('')} aria-label=\${t.clearSearchLabel}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200 flex items-center justify-center text-xs font-bold">✕</button>
                      \`}
                    </div>
                    \${normalizedSearch && html\`
                      <span className="text-[11px] font-bold font-mono-tabular text-indigo-700 whitespace-nowrap shrink-0">
                        \${filteredVisibleMessages.length + filteredStarterMessages.length}
                      </span>
                    \`}
                  </div>
                </div>

                \${isOffline && html\`
                  <div className="shrink-0 bg-rose-50 border-b border-rose-200 px-4 py-1.5 text-xs font-medium text-rose-800 text-center">
                    \${t.offlineWarning}
                  </div>
                \`}

                <div className="relative flex-1 min-h-0 flex flex-col">
                  <div ref=\${feedRef} onScroll=\${handleFeedScroll} className="flex-1 overflow-y-auto px-2.5 sm:px-5 py-2 space-y-1.5">
                    <div className="max-w-5xl mx-auto space-y-1.5">
                      \${polls.map((poll) => {
                        const counts = poll.counts || [];
                        const total = counts.reduce((a, b) => a + (b || 0), 0);
                        const selIdx = typeof userVotes[poll.id] === 'number' ? userVotes[poll.id] : null;
                        return html\`
                          <div key=\${poll.id} className="bg-white border border-slate-200 rounded-2xl p-3 shadow-xs space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-[10px] font-bold">\${t.livePollBadge} · \${poll.createdBy}</span>
                            </div>
                            <div className="font-bold text-xs sm:text-sm text-slate-900">\${poll.question}</div>
                            <div className="space-y-1">
                              \${(poll.options || []).map((opt, idx) => {
                                const c = counts[idx] || 0;
                                const pct = total > 0 ? Math.round((c / total) * 100) : 0;
                                const chosen = selIdx === idx;
                                return html\`
                                  <button key=\${idx} type="button" onClick=\${() => handleVotePoll(poll.id, idx)}
                                    className=\${\`relative w-full min-h-[38px] rounded-xl border text-left overflow-hidden \${chosen ? 'border-indigo-700 bg-indigo-50/40' : 'border-slate-200 bg-slate-50'}\`}>
                                    <div className=\${\`absolute inset-y-0 left-0 \${chosen ? 'bg-indigo-100/90' : 'bg-teal-100/75'}\`} style=\${{ width: pct + '%' }}></div>
                                    <div className="relative z-10 px-3 py-1.5 flex items-center justify-between text-xs font-semibold">
                                      <span>\${opt} \${chosen ? \`(\${t.yourVoteLabel})\` : ''}</span>
                                      <span className="font-mono-tabular">(\${c}) \${pct}%</span>
                                    </div>
                                  </button>
                                \`;
                              })}
                            </div>
                            <div className="text-[10px] text-slate-500 flex justify-between">
                              <span>\${t.tapToVoteHint}</span>
                              <span className="font-mono-tabular font-semibold">\${total} \${total === 1 ? t.voteLabel : t.votesLabel}</span>
                            </div>
                          </div>
                        \`;
                      })}
                      \${normalizedSearch && filteredStarterMessages.length === 0 && filteredVisibleMessages.length === 0 ? html\`
                        <div className="py-8 text-center space-y-2">
                          <p className="text-xs font-semibold text-slate-700">\${t.searchNoResultsMsg}</p>
                          <button type="button" onClick=\${() => setSearchQuery('')}
                            className="px-3 py-1.5 rounded-lg bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700 hover:bg-indigo-100">\${t.clearSearchLabel}</button>
                        </div>
                      \` : html\`
                        \${filteredStarterMessages.map((s) => renderMsgRow({
                          id: s.id, senderName: s.nickname, body: s.text, timeLabel: s.time,
                          isOwn: false, isAdminSender: Boolean(s.isAdmin)
                        }))}
                        \${filteredVisibleMessages.map((m) => renderMsgRow({
                          id: m.id, senderName: m.nickname, senderClientId: m.clientId, body: m.text, type: m.type, stickerId: m.stickerId, stickerCategory: m.stickerCategory, stickerValue: m.stickerValue, timeLabel: formatTime(m.createdAt),
                          isOwn: m.clientId === clientId, isAdminSender: Boolean(m.isAdmin),
                          replyToId: m.replyToId, replyToNickname: m.replyToNickname, replyToText: m.replyToText
                        }))}
                      \`}
                      <div ref=\${endRef} />
                    </div>
                  </div>
                  \${!isNearBottom && html\`
                    <div className="pointer-events-none absolute bottom-3 inset-x-0 flex justify-center z-20 px-4">
                      <button type="button" onClick=\${handleJumpToLatest}
                        className="pointer-events-auto min-h-[34px] px-3.5 py-1.5 rounded-full bg-indigo-700 text-white text-xs font-bold shadow-lg border border-white/20 inline-flex items-center gap-1.5">
                        ↓ \${t.jumpToLatestBtn}
                        \${newMessagesWhileAway > 0 && html\`<span className="px-1.5 py-0.5 rounded-full bg-amber-300 text-amber-950 text-[10px] font-extrabold font-mono-tabular">+\${newMessagesWhileAway} \${t.newMessagesBadge}</span>\`}
                      </button>
                    </div>
                  \`}
                </div>

                <form onSubmit=\${handleSend} className="shrink-0 bg-white border-t border-slate-200 px-2.5 sm:px-5 py-1.5">
                  <div className="max-w-5xl mx-auto space-y-1.5">
                    \${replyTarget && html\`
                      <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs">
                        <div className="min-w-0">
                          <div className="font-bold text-[10px] text-indigo-800">\${t.replyingToLabel} \${replyTarget.nickname}</div>
                          <div className="text-[11px] text-slate-700 truncate">\${replyTarget.text}</div>
                        </div>
                        <button type="button" onClick=\${() => setReplyTarget(null)} className="px-2 py-0.5 rounded-lg bg-white border border-indigo-200 text-xs font-bold">✕</button>
                      </div>
                    \`}
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                      \${t.quickHelpers.map((h) => html\`
                        <button key=\${h.label} type="button" onClick=\${() => handleQuickInsert(h.insertText)}
                          className=\${\`min-h-[28px] px-2.5 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap shrink-0 \${activeRoomInfo.softBgClass} \${activeRoomInfo.accentTextClass}\`}>
                          \${h.label}
                        </button>
                      \`)}
                    </div>
                    \${stickerOpen && !isUserMuted && html\`
                      <div className="rounded-2xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 border-b border-slate-200">
                          <span className="text-xs font-extrabold text-slate-800">\${t.stickerTrayTitle}</span>
                          <button type="button" onClick=\${() => setStickerOpen(false)} className="px-2 py-0.5 rounded-lg bg-white border border-slate-200 text-xs font-bold">✕</button>
                        </div>
                        <div className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-50/70 border-b border-slate-100">
                          \${[
                            ['numbers', t.stickerCatNumbers],
                            ['winning', t.stickerCatWinning],
                            ['guessing', t.stickerCatGuessing]
                          ].map(([cat, label]) => html\`
                            <button key=\${cat} type="button" onClick=\${() => setStickerCat(cat)}
                              className=\${\`px-2.5 py-1 rounded-xl text-[11px] font-bold whitespace-nowrap \${stickerCat === cat ? 'bg-gradient-to-r from-indigo-700 to-teal-700 text-white' : 'bg-white border border-slate-200 text-slate-700'}\`}>
                              \${label}
                            </button>
                          \`)}
                        </div>
                        <div className="p-2.5 max-h-52 overflow-y-auto">
                          \${stickerCat === 'numbers' ? html\`
                            <div className="grid grid-cols-5 gap-2">
                              \${STICKERS.numbers.map((st) => html\`
                                <button key=\${st.id} type="button" disabled=\${sending || (!isAdmin && cooldownLeft > 0)} onClick=\${() => handleSendSticker(st)}
                                  className=\${\`min-h-[48px] rounded-xl border-2 font-extrabold text-xl font-mono-tabular shadow-xs disabled:opacity-50 \${st.badgeClass}\`}>
                                  \${st.label}
                                </button>
                              \`)}
                            </div>
                          \` : html\`
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                              \${(stickerCat === 'winning' ? STICKERS.winning : STICKERS.guessing).map((st) => html\`
                                <button key=\${st.id} type="button" disabled=\${sending || (!isAdmin && cooldownLeft > 0)} onClick=\${() => handleSendSticker(st)}
                                  className=\${\`min-h-[46px] px-2.5 py-1.5 rounded-xl border-2 text-left shadow-xs disabled:opacity-50 \${st.badgeClass}\`}>
                                  <div className="text-xs font-extrabold uppercase truncate">\${st.label}</div>
                                  \${st.subLabel && html\`<div className="text-[9px] font-semibold opacity-90 uppercase truncate">\${st.subLabel}</div>\`}
                                </button>
                              \`)}
                            </div>
                          \`}
                        </div>
                      </div>
                    \`}
                    \${isUserMuted ? html\`
                      <p className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 font-semibold">\${t.mutedUserError}</p>
                    \` : errorMsg && html\`
                      <div className="text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-1.5 font-semibold flex items-center justify-between gap-2">
                        <span>\${errorMsg}</span>
                        \${retryableNetworkError && html\`
                          <button type="button" disabled=\${sending} onClick=\${() => pendingStickerRetry ? handleSendSticker(pendingStickerRetry) : sendTextMessage()}
                            className="px-2.5 py-1 rounded-lg bg-rose-700 text-white text-[11px] font-bold shrink-0 disabled:opacity-50">\${t.retryBtn}</button>
                        \`}
                      </div>
                    \`}
                    <div className="flex gap-1.5 sm:gap-2">
                      <button type="button" disabled=\${isUserMuted} onClick=\${() => setStickerOpen((p) => !p)}
                        className=\${\`min-h-[40px] px-2.5 sm:px-3 rounded-xl border text-xs font-bold shrink-0 whitespace-nowrap disabled:opacity-50 \${stickerOpen ? 'bg-indigo-700 border-indigo-700 text-white' : 'bg-amber-50 border-amber-300 text-amber-950'}\`}>
                        ✨ \${t.stickersBtn}
                      </button>
                      <input ref=\${inputRef} type="text" value=\${text} disabled=\${isUserMuted} onInput=\${(e) => { setText(e.target.value); if (errorMsg) { setErrorMsg(''); setRetryableNetworkError(false); } }} maxLength="500"
                        placeholder=\${isUserMuted ? t.mutedUserError : t.messagePlaceholder}
                        className="min-w-0 flex-1 min-h-[40px] px-3 sm:px-3.5 rounded-xl bg-slate-100 border border-slate-300 text-[13px] focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-700 disabled:opacity-60" />
                      <button type="submit" disabled=\${sending || isUserMuted || (!isAdmin && cooldownLeft > 0)}
                        className=\${\`min-h-[40px] px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap disabled:opacity-60 shrink-0 \${activeRoomInfo.bubbleBgClass}\`}>
                        \${sending ? t.sendingBtn : !isAdmin && cooldownLeft > 0 ? cooldownLeft + 's' : t.sendBtn}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            \`}

            \${showSettings && html\`
              <div className="fixed inset-0 z-50 flex flex-col bg-slate-50">
                <header className="shrink-0 h-14 sm:h-16 bg-gradient-to-r from-indigo-700 via-indigo-800 to-teal-700 text-white px-3 sm:px-6 flex items-center justify-between">
                  <button type="button" onClick=\${() => setShowSettings(false)} className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/15 text-sm font-semibold">← \${t.backBtn}</button>
                  <span className="font-bold text-sm sm:text-base">\${t.userSettingsTitle}</span>
                  <button type="button" onClick=\${() => setShowSettings(false)} className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-amber-300 text-amber-950 text-xs sm:text-sm font-semibold">\${t.doneBtn}</button>
                </header>
                <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                  <div className="max-w-2xl mx-auto space-y-5 pb-8">
                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                      <h3 className="font-semibold text-base">\${t.nicknameModalTitle}</h3>
                      <div className="flex gap-2">
                        <input type="text" value=\${nickDraft} onInput=\${(e) => setNickDraft(e.target.value)} maxLength="24"
                          placeholder=\${t.nicknamePlaceholder} className="min-w-0 flex-1 min-h-[44px] px-3 rounded-xl border border-slate-300 text-sm" />
                        <button type="button" onClick=\${() => {
                          const clean = nickDraft.trim();
                          if (clean.length >= 2) { localStorage.setItem('dlkl_nick', clean); setNickname(clean); }
                        }} className="min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-sm font-semibold whitespace-nowrap">\${t.saveNicknameBtn}</button>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3">
                      <h3 className="font-semibold text-base">\${t.languageLabel}</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        \${[['en', 'English'], ['bn', 'বাংলা'], ['ml', 'മലയാളം'], ['ta', 'தமிழ்']].map(([code, label]) => html\`
                          <button key=\${code} type="button" onClick=\${() => setLang(code)}
                            className=\${\`min-h-[44px] rounded-xl text-sm font-semibold border \${lang === code ? 'bg-gradient-to-r from-indigo-700 to-teal-700 border-indigo-700 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}\`}>
                            \${label}
                          </button>
                        \`)}
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2.5">
                      <h3 className="font-semibold text-base">\${t.communityRulesTitle}</h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                        <li>1. \${t.ruleNoLinks}</li>
                        <li>2. \${t.ruleRespectful}</li>
                        <li>3. \${t.ruleEntertainment}</li>
                      </ul>
                      <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">\${t.footerDisclaimerText}</p>
                    </div>
                  </div>
                </div>
              </div>
            \`}

            \${showAddToHome && html\`
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4" onClick=\${() => setShowAddToHome(false)}>
                <div className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden" onClick=\${(e) => e.stopPropagation()}>
                  <div className="bg-gradient-to-r from-indigo-700 via-indigo-800 to-teal-700 text-white px-5 py-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      \${renderBrandLogo('sm')}
                      <div className="min-w-0">
                        <h2 className="text-base sm:text-lg font-extrabold truncate">\${t.addToHomeTitle}</h2>
                        <p className="text-xs text-indigo-100 truncate">\${t.addToHomeSubtitle}</p>
                      </div>
                    </div>
                    <button type="button" onClick=\${() => setShowAddToHome(false)} className="w-8 h-8 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-bold shrink-0">✕</button>
                  </div>
                  <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 space-y-2">
                      <h3 className="text-sm font-extrabold text-emerald-950">\${t.androidChromeTitle}</h3>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        <li><strong className="text-emerald-900">1.</strong> \${t.androidStep1}</li>
                        <li><strong className="text-emerald-900">2.</strong> \${t.androidStep2}</li>
                        <li><strong className="text-emerald-900">3.</strong> \${t.androidStep3}</li>
                      </ol>
                    </div>
                    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4 space-y-2">
                      <h3 className="text-sm font-extrabold text-indigo-950">\${t.iphoneSafariTitle}</h3>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                        <li><strong className="text-indigo-900">1.</strong> \${t.iphoneStep1}</li>
                        <li><strong className="text-indigo-900">2.</strong> \${t.iphoneStep2}</li>
                        <li><strong className="text-indigo-900">3.</strong> \${t.iphoneStep3}</li>
                      </ol>
                    </div>
                    <button type="button" onClick=\${() => setShowAddToHome(false)}
                      className="w-full min-h-[42px] rounded-xl bg-gradient-to-r from-indigo-700 to-teal-700 text-white text-sm font-bold">\${t.doneBtn}</button>
                  </div>
                </div>
              </div>
            \`}
          </div>
        \`;
      }

      createRoot(document.getElementById('root')).render(html\`<\${App} />\`);
    ${closeScript}
  </body>
</html>
`;
}
