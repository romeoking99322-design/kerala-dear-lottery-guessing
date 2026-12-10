export type StickerCategory = 'numbers' | 'winning' | 'guessing';

export type StickerIconKey =
  | 'number'
  | 'trophy'
  | 'crown'
  | 'sparkles'
  | 'star'
  | 'award'
  | 'flame'
  | 'target'
  | 'board';

export interface ChatSticker {
  id: string;
  category: StickerCategory;
  label: string;
  sendText: string;
  subLabel?: string;
  badgeClass: string;
  iconKey: StickerIconKey;
}

export const NUMBER_STICKERS: ChatSticker[] = [
  {
    id: 'num_0',
    category: 'numbers',
    label: '0',
    sendText: '0',
    badgeClass: 'bg-gradient-to-br from-slate-700 to-slate-900 text-white border-slate-500/40',
    iconKey: 'number',
  },
  {
    id: 'num_1',
    category: 'numbers',
    label: '1',
    sendText: '1',
    badgeClass: 'bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-indigo-400/40',
    iconKey: 'number',
  },
  {
    id: 'num_2',
    category: 'numbers',
    label: '2',
    sendText: '2',
    badgeClass: 'bg-gradient-to-br from-teal-600 to-emerald-700 text-white border-teal-400/40',
    iconKey: 'number',
  },
  {
    id: 'num_3',
    category: 'numbers',
    label: '3',
    sendText: '3',
    badgeClass: 'bg-gradient-to-br from-amber-400 to-amber-600 text-amber-950 border-amber-300',
    iconKey: 'number',
  },
  {
    id: 'num_4',
    category: 'numbers',
    label: '4',
    sendText: '4',
    badgeClass: 'bg-gradient-to-br from-rose-500 to-rose-700 text-white border-rose-300/40',
    iconKey: 'number',
  },
  {
    id: 'num_5',
    category: 'numbers',
    label: '5',
    sendText: '5',
    badgeClass: 'bg-gradient-to-br from-sky-500 to-blue-700 text-white border-sky-300/40',
    iconKey: 'number',
  },
  {
    id: 'num_6',
    category: 'numbers',
    label: '6',
    sendText: '6',
    badgeClass: 'bg-gradient-to-br from-violet-600 to-purple-800 text-white border-violet-300/40',
    iconKey: 'number',
  },
  {
    id: 'num_7',
    category: 'numbers',
    label: '7',
    sendText: '7',
    badgeClass: 'bg-gradient-to-br from-emerald-500 to-green-700 text-white border-emerald-300/40',
    iconKey: 'number',
  },
  {
    id: 'num_8',
    category: 'numbers',
    label: '8',
    sendText: '8',
    badgeClass: 'bg-gradient-to-br from-orange-500 to-red-600 text-white border-orange-300/40',
    iconKey: 'number',
  },
  {
    id: 'num_9',
    category: 'numbers',
    label: '9',
    sendText: '9',
    badgeClass: 'bg-gradient-to-br from-cyan-600 to-teal-800 text-white border-cyan-300/40',
    iconKey: 'number',
  },
];

export const WINNING_STICKERS: ChatSticker[] = [
  {
    id: 'win_big',
    category: 'winning',
    label: 'BIG WIN!',
    sendText: 'BIG WIN!',
    subLabel: 'Congratulations',
    badgeClass: 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-amber-950 border-amber-300',
    iconKey: 'trophy',
  },
  {
    id: 'win_jackpot',
    category: 'winning',
    label: 'JACKPOT!',
    sendText: 'JACKPOT!',
    subLabel: 'Golden Hit',
    badgeClass: 'bg-gradient-to-r from-indigo-700 via-violet-700 to-amber-500 text-white border-amber-300/60',
    iconKey: 'crown',
  },
  {
    id: 'win_winner',
    category: 'winning',
    label: 'WINNER!',
    sendText: 'WINNER!',
    subLabel: 'Celebrate',
    badgeClass: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-emerald-300/50',
    iconKey: 'award',
  },
  {
    id: 'win_lucky',
    category: 'winning',
    label: 'LUCKY HIT!',
    sendText: 'LUCKY HIT!',
    subLabel: 'Bullseye',
    badgeClass: 'bg-gradient-to-r from-sky-600 to-indigo-700 text-white border-sky-300/50',
    iconKey: 'sparkles',
  },
  {
    id: 'win_top',
    category: 'winning',
    label: 'TOP PRIZE!',
    sendText: 'TOP PRIZE!',
    subLabel: 'Champion',
    badgeClass: 'bg-gradient-to-r from-rose-600 to-amber-500 text-white border-rose-300/50',
    iconKey: 'star',
  },
  {
    id: 'win_first',
    category: 'winning',
    label: '1ST PRIZE!',
    sendText: '1ST PRIZE!',
    subLabel: 'Super Match',
    badgeClass: 'bg-gradient-to-r from-teal-700 to-amber-500 text-white border-amber-200/60',
    iconKey: 'trophy',
  },
];

export const GUESSING_STICKERS: ChatSticker[] = [
  {
    id: 'guess_aboard',
    category: 'guessing',
    label: 'A BOARD',
    sendText: 'A BOARD',
    subLabel: 'Board Pick',
    badgeClass: 'bg-gradient-to-r from-teal-700 to-emerald-700 text-white border-teal-300/40',
    iconKey: 'board',
  },
  {
    id: 'guess_bboard',
    category: 'guessing',
    label: 'B BOARD',
    sendText: 'B BOARD',
    subLabel: 'Board Pick',
    badgeClass: 'bg-gradient-to-r from-indigo-700 to-blue-700 text-white border-indigo-300/40',
    iconKey: 'board',
  },
  {
    id: 'guess_cboard',
    category: 'guessing',
    label: 'C BOARD',
    sendText: 'C BOARD',
    subLabel: 'Board Pick',
    badgeClass: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-300/50',
    iconKey: 'board',
  },
  {
    id: 'guess_3digit',
    category: 'guessing',
    label: '3-DIGIT GUESS',
    sendText: '3-DIGIT GUESS',
    subLabel: 'Target Pick',
    badgeClass: 'bg-gradient-to-r from-emerald-600 to-teal-800 text-white border-emerald-300/40',
    iconKey: 'target',
  },
  {
    id: 'guess_hot',
    category: 'guessing',
    label: 'HOT NUMBER',
    sendText: 'HOT NUMBER',
    subLabel: 'Trending',
    badgeClass: 'bg-gradient-to-r from-orange-600 to-rose-600 text-white border-orange-300/50',
    iconKey: 'flame',
  },
  {
    id: 'guess_luck',
    category: 'guessing',
    label: 'GOOD LUCK!',
    sendText: 'GOOD LUCK!',
    subLabel: 'Best Wishes',
    badgeClass: 'bg-gradient-to-r from-sky-600 to-teal-700 text-white border-sky-300/40',
    iconKey: 'sparkles',
  },
];

export const ALL_STICKERS: ChatSticker[] = [
  ...NUMBER_STICKERS,
  ...WINNING_STICKERS,
  ...GUESSING_STICKERS,
];

const STICKER_MAP: Record<string, ChatSticker> = Object.fromEntries(
  ALL_STICKERS.map((s) => [s.id, s]),
);

export function getStickerById(stickerId?: string): ChatSticker | null {
  if (!stickerId) return null;
  return STICKER_MAP[stickerId] || null;
}

export function resolveSticker(params: {
  stickerId?: string;
  type?: string;
  stickerCategory?: string;
  stickerValue?: string;
  text?: string;
}): ChatSticker | null {
  if (params.stickerId && STICKER_MAP[params.stickerId]) {
    return STICKER_MAP[params.stickerId];
  }
  if (params.type !== 'sticker') {
    return null;
  }
  const valueClean = (params.stickerValue || params.text || '').trim();
  const byValue = ALL_STICKERS.find(
    (s) => s.label === valueClean || s.sendText === valueClean,
  );
  if (byValue) return byValue;

  if (valueClean) {
    const cat: StickerCategory =
      params.stickerCategory === 'winning' || params.stickerCategory === 'guessing'
        ? params.stickerCategory
        : 'numbers';
    return {
      id: params.stickerId || `custom_${cat}`,
      category: cat,
      label: valueClean.slice(0, 40),
      sendText: valueClean,
      badgeClass:
        cat === 'winning'
          ? 'bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-amber-950 border-amber-300'
          : cat === 'guessing'
          ? 'bg-gradient-to-r from-teal-700 to-emerald-700 text-white border-teal-300/40'
          : 'bg-gradient-to-br from-indigo-600 to-indigo-800 text-white border-indigo-400/40',
      iconKey: cat === 'winning' ? 'trophy' : cat === 'guessing' ? 'target' : 'number',
    };
  }
  return null;
}
