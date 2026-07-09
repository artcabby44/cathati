// ── Avatar color options ──────────────────────────────────────────────────────

export type AvatarColor =
  | 'rose'
  | 'violet'
  | 'blue'
  | 'teal'
  | 'amber'
  | 'green'
  | 'pink'
  | 'indigo';

export const AVATAR_COLORS: AvatarColor[] = [
  'rose', 'violet', 'blue', 'teal', 'amber', 'green', 'pink', 'indigo',
];

// ── Core domain types ─────────────────────────────────────────────────────────

export interface Friend {
  id: string;
  name: string;
  emoji: string;
  color: AvatarColor;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  paidById: string;        // Friend.id who paid
  participantIds: string[]; // Friend.ids who share this expense
  notes?: string;
  createdAt: number;       // Date.now()
}

export interface Session {
  name: string;
  eventName?: string;
  createdAt: number;
}

// ── Calculation result types ──────────────────────────────────────────────────

export interface PersonBalance {
  friend: Friend;
  totalPaid: number;
  fairShare: number;
  balance: number; // positive = owed money, negative = owes money
}

export interface Settlement {
  from: Friend;  // who pays
  to: Friend;    // who receives
  amount: number;
}

export interface CalculationResult {
  totalExpenses: number;
  perPerson: PersonBalance[];
  settlements: Settlement[];
}

// ── App view states ───────────────────────────────────────────────────────────

export type AppView = 'welcome' | 'session' | 'summary';
