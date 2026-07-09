import type { Friend, Expense, PersonBalance, Settlement, CalculationResult } from '../types';

/**
 * Formats a peso amount with ₱ symbol and comma-separated thousands.
 */
export function formatPeso(amount: number): string {
  return `₱${Math.abs(amount).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Rounds to 2 decimal places to avoid floating point drift.
 */
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Calculates per-person balances and simplified settlements.
 *
 * Settlement algorithm:
 * 1. Compute each person's net balance (paid - fair share).
 * 2. Separate into creditors (positive) and debtors (negative).
 * 3. Greedily match largest debtor with largest creditor.
 * 4. Produces the minimum number of transfers.
 */
export function calculateSplits(
  friends: Friend[],
  expenses: Expense[],
): CalculationResult {
  if (friends.length === 0 || expenses.length === 0) {
    return { totalExpenses: 0, perPerson: [], settlements: [] };
  }

  const friendMap = new Map(friends.map((f) => [f.id, f]));

  // ── Step 1: Compute total paid and fair share per person ─────────────────
  const totalPaid = new Map<string, number>(friends.map((f) => [f.id, 0]));
  const totalOwed = new Map<string, number>(friends.map((f) => [f.id, 0]));

  let grandTotal = 0;

  for (const expense of expenses) {
    const amount = expense.amount;
    const participants = expense.participantIds;

    if (participants.length === 0) continue;

    const share = round2(amount / participants.length);
    grandTotal += amount;

    // Credit the payer
    totalPaid.set(expense.paidById, (totalPaid.get(expense.paidById) ?? 0) + amount);

    // Distribute fair share among participants
    for (const pid of participants) {
      totalOwed.set(pid, (totalOwed.get(pid) ?? 0) + share);
    }
  }

  // ── Step 2: Build balance map ─────────────────────────────────────────────
  const balances = new Map<string, number>();
  for (const friend of friends) {
    const paid = totalPaid.get(friend.id) ?? 0;
    const owed = totalOwed.get(friend.id) ?? 0;
    balances.set(friend.id, round2(paid - owed));
  }

  // ── Step 3: Build perPerson summary ──────────────────────────────────────
  const perPerson: PersonBalance[] = friends.map((friend) => {
    const paid = totalPaid.get(friend.id) ?? 0;
    const fairShare = totalOwed.get(friend.id) ?? 0;
    const balance = balances.get(friend.id) ?? 0;
    return { friend, totalPaid: paid, fairShare, balance };
  });

  // ── Step 4: Debt simplification (greedy min-transfers) ───────────────────
  const settlements: Settlement[] = [];

  // Work with mutable copies
  const netBalances: { id: string; amount: number }[] = friends.map((f) => ({
    id: f.id,
    amount: balances.get(f.id) ?? 0,
  }));

  // Separate creditors (+) and debtors (-)
  const creditors = netBalances
    .filter((b) => b.amount > 0.005)
    .sort((a, b) => b.amount - a.amount);
  const debtors = netBalances
    .filter((b) => b.amount < -0.005)
    .sort((a, b) => a.amount - b.amount);

  let ci = 0;
  let di = 0;

  while (ci < creditors.length && di < debtors.length) {
    const creditor = creditors[ci];
    const debtor = debtors[di];

    const transfer = Math.min(creditor.amount, -debtor.amount);
    const rounded = round2(transfer);

    if (rounded > 0) {
      const from = friendMap.get(debtor.id);
      const to = friendMap.get(creditor.id);
      if (from && to) {
        settlements.push({ from, to, amount: rounded });
      }
    }

    creditor.amount = round2(creditor.amount - transfer);
    debtor.amount = round2(debtor.amount + transfer);

    if (Math.abs(creditor.amount) < 0.005) ci++;
    if (Math.abs(debtor.amount) < 0.005) di++;
  }

  return {
    totalExpenses: round2(grandTotal),
    perPerson,
    settlements,
  };
}
