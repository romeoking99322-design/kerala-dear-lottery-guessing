import type { Timestamp } from 'firebase/firestore';

export type RoomId = 'kerala' | 'dear_1pm' | 'dear_6pm' | 'dear_8pm';

export type Language = 'en' | 'bn' | 'ml' | 'ta';

export interface ReplyReference {
  id: string;
  nickname: string;
  text: string;
}

export interface ChatMessage {
  id: string;
  roomId: RoomId;
  nickname: string;
  text: string;
  clientId: string;
  isAdmin: boolean;
  type?: 'text' | 'sticker';
  replyToId?: string;
  replyToNickname?: string;
  replyToText?: string;
  dayKey?: string;
  stickerId?: string;
  stickerCategory?: 'numbers' | 'winning' | 'guessing';
  stickerValue?: string;
  createdAt: Timestamp | null;
}

export interface GroupPoll {
  id: string;
  roomId: RoomId;
  question: string;
  options: string[];
  counts: number[];
  createdBy: string;
  clientId: string;
  isAdmin: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface RoomMeta {
  roomId: RoomId;
  announcement: string;
  announcementBy: string;
  updatedAt: Timestamp | null;
}

export interface LeaderboardEntry {
  id: string;
  nickname: string;
  kerala: boolean;
  dear1pm: boolean;
  dear6pm: boolean;
  dear8pm: boolean;
  score: number;
  updatedBy: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface MutedUser {
  id: string;
  nickname: string;
  normalizedNickname: string;
  clientId: string;
  reason: string;
  mutedBy: string;
  createdAt: Timestamp | null;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}
