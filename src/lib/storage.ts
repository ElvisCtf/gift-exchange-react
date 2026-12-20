import type { DrawSession } from '../types';

const PARTICIPANTS_KEY = 'santa_spin_participants_v1';
const ACTIVE_SESSION_KEY = 'santa_spin_active_session_v1';
const HISTORY_KEY = 'santa_spin_history_v1';
const MAX_HISTORY_ENTRIES = 50;

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadParticipants(): string[] {
  if (typeof window === 'undefined') return [];
  const data = safeParse<unknown>(window.localStorage.getItem(PARTICIPANTS_KEY), []);
  if (!Array.isArray(data)) return [];
  return data.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
}

export function saveParticipants(participants: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PARTICIPANTS_KEY, JSON.stringify(participants));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadActiveSession(): DrawSession | null {
  if (typeof window === 'undefined') return null;
  const session = safeParse<DrawSession | null>(
    window.localStorage.getItem(ACTIVE_SESSION_KEY),
    null,
  );
  if (!session || !Array.isArray(session.assignments) || !session.id) return null;
  return session;
}

export function saveActiveSession(session: DrawSession | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!session) {
      window.localStorage.removeItem(ACTIVE_SESSION_KEY);
    } else {
      window.localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadHistory(): DrawSession[] {
  if (typeof window === 'undefined') return [];
  const list = safeParse<unknown>(window.localStorage.getItem(HISTORY_KEY), []);
  if (!Array.isArray(list)) return [];
  return list.filter((s): s is DrawSession => Boolean(s && typeof s === 'object' && 'id' in s));
}

export function saveHistory(history: DrawSession[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      HISTORY_KEY,
      JSON.stringify(history.slice(0, MAX_HISTORY_ENTRIES)),
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function upsertHistorySession(history: DrawSession[], session: DrawSession): DrawSession[] {
  const filtered = history.filter((item) => item.id !== session.id);
  const next = [session, ...filtered].slice(0, MAX_HISTORY_ENTRIES);
  saveHistory(next);
  return next;
}

export function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `draw-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
