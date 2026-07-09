import { create } from 'zustand';
import { nanoid } from '../lib/nanoid';
import type { Friend, Expense, Session, AppView, AvatarColor } from '../types';
import { AVATAR_COLORS } from '../types';

// ── State shape ───────────────────────────────────────────────────────────────

interface AppState {
  view: AppView;
  session: Session | null;
  friends: Friend[];
  expenses: Expense[];
  theme: 'light' | 'dark';

  // ── Actions ──
  setView: (view: AppView) => void;
  createSession: (name: string, eventName?: string) => void;
  resetSession: () => void;

  addFriend: (name: string, emoji?: string, color?: AvatarColor) => void;
  removeFriend: (id: string) => void;
  updateFriend: (id: Friend) => void;

  addExpense: (expense: Omit<Expense, 'id' | 'createdAt'>) => void;
  removeExpense: (id: string) => void;
  updateExpense: (expense: Expense) => void;

  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

// ── Default emojis pool ───────────────────────────────────────────────────────

const EMOJI_POOL = ['😊', '😎', '🥳', '🤩', '🌟', '🍕', '🎉', '🐱', '🦊', '🐧', '🦄', '🌺'];

function getNextColor(friends: Friend[]): AvatarColor {
  const index = friends.length % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

function getNextEmoji(friends: Friend[]): string {
  const index = friends.length % EMOJI_POOL.length;
  return EMOJI_POOL[index];
}

// ── Store ─────────────────────────────────────────────────────────────────────

export const useAppStore = create<AppState>((set, get) => ({
  view: 'welcome',
  session: null,
  friends: [],
  expenses: [],
  theme: 'light',

  setView: (view) => set({ view }),

  createSession: (name, eventName) =>
    set({
      session: { name: name.trim(), eventName: eventName?.trim() || undefined, createdAt: Date.now() },
      view: 'session',
      friends: [],
      expenses: [],
    }),

  resetSession: () =>
    set({ session: null, friends: [], expenses: [], view: 'welcome' }),

  addFriend: (name, emoji, color) => {
    const friends = get().friends;
    set({
      friends: [
        ...friends,
        {
          id: nanoid(),
          name: name.trim(),
          emoji: emoji ?? getNextEmoji(friends),
          color: color ?? getNextColor(friends),
        },
      ],
    });
  },

  removeFriend: (id) =>
    set((state) => ({
      friends: state.friends.filter((f) => f.id !== id),
      // Remove this friend from all expenses' participant lists & clear expenses they paid
      expenses: state.expenses
        .filter((e) => e.paidById !== id)
        .map((e) => ({
          ...e,
          participantIds: e.participantIds.filter((pid) => pid !== id),
        }))
        .filter((e) => e.participantIds.length > 0),
    })),

  updateFriend: (updated) =>
    set((state) => ({
      friends: state.friends.map((f) => (f.id === updated.id ? updated : f)),
    })),

  addExpense: (expense) =>
    set((state) => ({
      expenses: [
        ...state.expenses,
        { ...expense, id: nanoid(), createdAt: Date.now() },
      ],
    })),

  removeExpense: (id) =>
    set((state) => ({
      expenses: state.expenses.filter((e) => e.id !== id),
    })),

  updateExpense: (updated) =>
    set((state) => ({
      expenses: state.expenses.map((e) => (e.id === updated.id ? updated : e)),
    })),

  toggleTheme: () => {
    const next = get().theme === 'light' ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', next === 'dark');
    set({ theme: next });
  },

  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    set({ theme });
  },
}));
