// Validation boundaries synchronized with firebase-blueprint.json & firestore.rules
export const LIMITS = {
  NICKNAME_MIN: 2,
  NICKNAME_MAX: 24,
  MESSAGE_MIN: 1,
  MESSAGE_MAX: 500,
  ANNOUNCEMENT_MAX: 400,
  POLL_QUESTION_MIN: 3,
  POLL_QUESTION_MAX: 160,
  POLL_OPTION_MAX: 60,
  REPLY_TEXT_MAX: 160,
  PIN_MIN: 4,
  PIN_MAX: 12,
  MUTE_REASON_MAX: 120,
  COOLDOWN_SECONDS: 5,
} as const;

// Matches http://, https://, www., t.me, telegram.me, wa.me, bit.ly, common domains (.com, .in, .org, .net, .co, .xyz, .me, .tv), and @handles
export const EXTERNAL_URL_REGEX =
  /(https?:\/\/|www\.|t\.me|telegram\.me|wa\.me|bit\.ly|youtu\.be|tinyurl\.com|[a-z0-9-]+\.(com|in|org|net|co|xyz|me|tv)(\b|\/|$)|(^|\s)@[a-z0-9_]{3,})/i;

// Matches +91 / international phone numbers, 10-digit Indian mobile numbers (6-9) with spaces/dashes/dots,
// 3-3-4 / 5-5 phone formats, 8+ contiguous digits, or phone numbers paired with call/whatsapp/ph/number/mob keywords.
export const PHONE_NUMBER_REGEX =
  /(\+\s*\d{1,4}[\s.-]*(?:\d[\s.-]*){6,13}|(?:^|[^\d])(?:91[\s.-]?|0)?[6-9](?:[\s.\-*_/]?\d){9}(?:[^\d]|$)|(?:^|[^\d])\d{3}[\s.-]+\d{3}[\s.-]+\d{4}(?:[^\d]|$)|(?:^|[^\d])\d{8,15}(?:[^\d]|$)|\b(whatsapp\s*(?:me|us|now|on|no|num|number)|call\s*(?:me|us|now|on))\b|\b(call|whatsapp|whats\s*app|whtsapp|ph|phone|mob|mobile|contact|number|num|no)\b[\s:.\-=is]{0,12}(?:\+?\d[\s.\-()]*){6,15})/i;

// Matches common English & Romanized regional profanity / abusive slurs strictly on word boundaries
export const PROFANITY_REGEX =
  /\b(fuck(?:ing|er|ed|off)?|shit(?:ty|head)?|bitch(?:es)?|asshole|bastard|motherfucker|dickhead|whore|slut|cunt|madarchod|bhenchod|behenchod|bhosdike|bsdk|chutiya|chutia|harami|kamina|kamine|randi|gandu|lauda|lawda|chodu|bokachoda|khanki|magi|myre|thendi|punda|koothi|otha)\b/i;

export function containsExternalUrl(text: string): boolean {
  return EXTERNAL_URL_REGEX.test(text);
}

export function containsPhoneNumber(text: string): boolean {
  return PHONE_NUMBER_REGEX.test(text);
}

export function containsProfanity(text: string): boolean {
  return PROFANITY_REGEX.test(text);
}

export function maskProfanity(text: string): string {
  const globalRegex = new RegExp(PROFANITY_REGEX.source, 'gi');
  return text.replace(globalRegex, (match) => `${match[0]}${'*'.repeat(Math.max(2, match.length - 1))}`);
}

export function sanitizeNickname(raw: string): string {
  return raw.trim().replace(/\s+/g, ' ').slice(0, LIMITS.NICKNAME_MAX);
}

export function normalizeNickname(raw: string): string {
  return sanitizeNickname(raw).toLowerCase();
}

export function isValidNickname(nickname: string): boolean {
  const cleaned = sanitizeNickname(nickname);
  return cleaned.length >= LIMITS.NICKNAME_MIN && cleaned.length <= LIMITS.NICKNAME_MAX;
}

export function sanitizeMessage(raw: string): string {
  return raw.trim().slice(0, LIMITS.MESSAGE_MAX);
}

export function sanitizeAnnouncement(raw: string): string {
  return raw.trim().slice(0, LIMITS.ANNOUNCEMENT_MAX);
}

export function sanitizeMuteReason(raw: string): string {
  return raw.trim().slice(0, LIMITS.MUTE_REASON_MAX);
}

export function getOrCreateClientId(): string {
  const STORAGE_KEY = 'dlkl_client_id';
  try {
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const randomPart =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
    const newId = `usr_${randomPart}`.slice(0, 48);
    localStorage.setItem(STORAGE_KEY, newId);
    return newId;
  } catch {
    return `usr_${Date.now().toString(36)}_guest`;
  }
}
