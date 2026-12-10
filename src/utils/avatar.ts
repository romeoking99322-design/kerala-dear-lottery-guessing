const AVATAR_PALETTES = [
  'bg-emerald-100 text-emerald-900 border-emerald-200',
  'bg-sky-100 text-sky-900 border-sky-200',
  'bg-indigo-100 text-indigo-900 border-indigo-200',
  'bg-rose-100 text-rose-900 border-rose-200',
  'bg-violet-100 text-violet-900 border-violet-200',
  'bg-cyan-100 text-cyan-900 border-cyan-200',
  'bg-orange-100 text-orange-900 border-orange-200',
] as const;

export function getAvatarColorClass(nickname: string, isAdmin?: boolean): string {
  if (isAdmin) {
    return 'bg-amber-100 text-amber-950 border-amber-300';
  }
  const clean = nickname.trim() || 'Guest';
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return AVATAR_PALETTES[hash % AVATAR_PALETTES.length];
}

export function getInitials(nickname: string): string {
  const clean = nickname.trim();
  if (!clean) return 'G';
  const parts = clean.split(/[\s_.-]+/).filter(Boolean);
  if (parts.length >= 2) {
    const first = Array.from(parts[0])[0] || '';
    const second = Array.from(parts[1])[0] || '';
    return `${first}${second}`.toUpperCase();
  }
  const chars = Array.from(clean);
  if (chars.length === 1) return chars[0].toUpperCase();
  // For ASCII names take 2 chars; for Indic scripts take 1 grapheme start to avoid splitting vowel signs
  const isAscii = /^[A-Za-z0-9]/.test(chars[0]) && /^[A-Za-z0-9]/.test(chars[1]);
  return isAscii ? `${chars[0]}${chars[1]}`.toUpperCase() : chars[0];
}
