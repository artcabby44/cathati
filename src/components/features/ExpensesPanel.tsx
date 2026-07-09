import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronUp, Receipt, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Textarea } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Avatar, AvatarGroup } from '../ui/Avatar';
import { EmptyState } from '../ui/index';
import { Hati } from '../mascot/Hati';
import { formatPeso } from '../../lib/calculator';
import { useAppStore } from '../../store/useAppStore';
import type { Expense, Friend } from '../../types';
import { clsx } from 'clsx';

// ── ExpenseForm ───────────────────────────────────────────────────────────────

interface ExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  existing?: Expense;
}

function ExpenseForm({ isOpen, onClose, existing }: ExpenseFormProps) {
  const friends     = useAppStore((s) => s.friends);
  const addExpense  = useAppStore((s) => s.addExpense);
  const updateExpense = useAppStore((s) => s.updateExpense);

  const [title,    setTitle]    = useState(existing?.title ?? '');
  const [amount,   setAmount]   = useState(existing ? String(existing.amount) : '');
  const [paidById, setPaidById] = useState(existing?.paidById ?? (friends[0]?.id ?? ''));
  const [participants, setParticipants] = useState<string[]>(
    existing?.participantIds ?? friends.map((f) => f.id),
  );
  const [notes,  setNotes]  = useState(existing?.notes ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!title.trim()) e.title = 'Title is required.';
    const amt = parseFloat(amount);
    if (!amount || isNaN(amt) || amt <= 0) e.amount = 'Enter a valid amount greater than 0.';
    if (!paidById) e.payer = 'Select who paid.';
    if (participants.length === 0) e.participants = 'Select at least one participant.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function toggleParticipant(id: string) {
    setParticipants((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
    setErrors((prev) => ({ ...prev, participants: '' }));
  }

  function toggleAll() {
    setParticipants((prev) =>
      prev.length === friends.length ? [] : friends.map((f) => f.id),
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const data = {
      title: title.trim(),
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      paidById,
      participantIds: participants,
      notes: notes.trim() || undefined,
    };
    if (existing) {
      updateExpense({ ...existing, ...data });
    } else {
      addExpense(data);
    }
    onClose();
  }

  function handleClose() {
    setTitle(''); setAmount(''); setNotes(''); setErrors({});
    onClose();
  }

  if (friends.length === 0) {
    return (
      <Modal isOpen={isOpen} onClose={onClose} title="Add expense" size="sm">
        <EmptyState
          illustration={<Hati size={80} animate message="Add friends first!" />}
          title="No friends yet"
          description="Add at least one friend before logging an expense."
          action={<Button onClick={onClose}>Got it</Button>}
        />
      </Modal>
    );
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={existing ? 'Edit expense' : 'Add expense'}
      size="md"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {/* Title */}
        <Input
          id="expense-title"
          label="What was it for? *"
          placeholder="e.g. Dinner at Nobu, Grab ride…"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: '' })); }}
          error={errors.title}
          autoFocus
          maxLength={80}
        />

        {/* Amount */}
        <Input
          id="expense-amount"
          label="Amount (₱) *"
          type="number"
          inputMode="decimal"
          placeholder="0.00"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => { setAmount(e.target.value); setErrors((p) => ({ ...p, amount: '' })); }}
          error={errors.amount}
          icon={<span className="text-sm font-semibold text-[var(--brand)]">₱</span>}
        />

        {/* Who paid */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-[var(--text-primary)]">Who paid? *</p>
          {errors.payer && <p className="text-xs text-[var(--danger)]" role="alert">{errors.payer}</p>}
          <div className="flex gap-2 flex-wrap">
            {friends.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => { setPaidById(f.id); setErrors((p) => ({ ...p, payer: '' })); }}
                className={clsx(
                  'flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm transition-all border',
                  paidById === f.id
                    ? 'bg-[var(--brand)] text-white border-[var(--brand)] shadow-sm'
                    : 'bg-[var(--bg-subtle)] text-[var(--text-primary)] border-[var(--border-default)] hover:border-[var(--brand)]',
                )}
                aria-pressed={paidById === f.id}
              >
                <span>{f.emoji}</span>
                <span className="font-medium">{f.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Participants */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-[var(--text-primary)]">Who's included? *</p>
            <button
              type="button"
              onClick={toggleAll}
              className="text-xs text-[var(--brand)] hover:underline font-medium"
            >
              {participants.length === friends.length ? 'Deselect all' : 'Select all'}
            </button>
          </div>
          {errors.participants && (
            <p className="text-xs text-[var(--danger)]" role="alert">{errors.participants}</p>
          )}
          <div className="flex gap-2 flex-wrap">
            {friends.map((f) => {
              const selected = participants.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleParticipant(f.id)}
                  className={clsx(
                    'flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm transition-all border',
                    selected
                      ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/40'
                      : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border-[var(--border-default)] hover:border-[var(--accent)]',
                  )}
                  aria-pressed={selected}
                >
                  {selected && <Check className="size-3" strokeWidth={3} />}
                  <span>{f.emoji}</span>
                  <span className="font-medium">{f.name}</span>
                </button>
              );
            })}
          </div>

          {/* Per-person preview */}
          {participants.length > 0 && amount && !isNaN(parseFloat(amount)) && parseFloat(amount) > 0 && (
            <p className="text-xs text-[var(--text-muted)] bg-[var(--bg-subtle)] rounded-xl px-3 py-2">
              Split: {formatPeso(parseFloat(amount) / participants.length)} each
              <span className="text-[var(--text-muted)]"> × {participants.length} {participants.length === 1 ? 'person' : 'people'}</span>
            </p>
          )}
        </div>

        {/* Notes */}
        <Textarea
          id="expense-notes"
          label="Notes (optional)"
          placeholder="Any details…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          maxLength={200}
        />

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Button type="button" variant="ghost" onClick={handleClose} fullWidth>
            Cancel
          </Button>
          <Button type="submit" fullWidth icon={existing ? <Check className="size-4" /> : <Plus className="size-4" />}>
            {existing ? 'Save changes' : 'Add expense'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// ── ExpenseCard ───────────────────────────────────────────────────────────────

interface ExpenseCardProps {
  expense: Expense;
  friends: Friend[];
  onRemove: () => void;
  onEdit: () => void;
}

function ExpenseCard({ expense, friends, onRemove, onEdit }: ExpenseCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const payer = friends.find((f) => f.id === expense.paidById);
  const participants = friends.filter((f) => expense.participantIds.includes(f.id));
  const perPerson = expense.participantIds.length > 0
    ? expense.amount / expense.participantIds.length
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
      className="glass-card rounded-2xl overflow-hidden"
    >
      {/* Main row */}
      <div className="p-4 flex items-start gap-3">
        {/* Payer avatar */}
        {payer && <Avatar {...payer} size="sm" className="mt-0.5 shrink-0" />}

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{expense.title}</p>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Paid by <span className="font-medium">{payer?.name ?? 'Unknown'}</span>
          </p>
        </div>

        {/* Amount */}
        <div className="text-right shrink-0">
          <p className="font-bold text-[var(--brand)]">{formatPeso(expense.amount)}</p>
          {participants.length > 0 && (
            <p className="text-xs text-[var(--text-muted)]">{formatPeso(perPerson)}/ea</p>
          )}
        </div>
      </div>

      {/* Expand row */}
      <div className="px-4 pb-3 flex items-center gap-2">
        <AvatarGroup items={participants} size="xs" max={6} />
        <span className="text-xs text-[var(--text-muted)] flex-1">
          {participants.length} {participants.length === 1 ? 'person' : 'people'}
        </span>

        {/* Actions */}
        {confirming ? (
          <div className="flex items-center gap-1">
            <span className="text-xs text-[var(--danger)]">Remove?</span>
            <Button
              variant="danger"
              size="sm"
              onClick={() => { onRemove(); setConfirming(false); }}
              className="!h-6 !px-2 text-xs"
            >Yes</Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setConfirming(false)}
              className="!h-6 !px-2 text-xs"
            >No</Button>
          </div>
        ) : (
          <div className="flex items-center gap-1">
            {expense.notes && (
              <button
                onClick={() => setExpanded((p) => !p)}
                className="size-6 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] transition-colors"
                aria-label={expanded ? 'Collapse notes' : 'Show notes'}
              >
                {expanded ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              </button>
            )}
            <button
              onClick={onEdit}
              className="size-6 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] transition-colors"
              aria-label="Edit expense"
            >
              <Receipt className="size-3.5" />
            </button>
            <button
              onClick={() => setConfirming(true)}
              className="size-6 rounded-lg flex items-center justify-center text-[var(--danger)] hover:bg-[var(--danger-soft)] transition-colors"
              aria-label="Remove expense"
            >
              <Trash2 className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Notes expansion */}
      <AnimatePresence>
        {expanded && expense.notes && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 pt-0">
              <div className="bg-[var(--bg-subtle)] rounded-xl px-3 py-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                {expense.notes}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── ExpensesPanel ─────────────────────────────────────────────────────────────

export function ExpensesPanel() {
  const friends        = useAppStore((s) => s.friends);
  const expenses       = useAppStore((s) => s.expenses);
  const removeExpense  = useAppStore((s) => s.removeExpense);

  const [isAdding, setIsAdding] = useState(false);
  const [editing,  setEditing]  = useState<Expense | null>(null);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <section aria-label="Expenses">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
            <span>Expenses</span>
            {expenses.length > 0 && (
              <span className="text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] px-2 py-0.5 rounded-full">
                {expenses.length}
              </span>
            )}
          </h2>
          {total > 0 && (
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              Total: <span className="font-semibold text-[var(--brand)]">{formatPeso(total)}</span>
            </p>
          )}
        </div>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setIsAdding(true)}
          icon={<Plus className="size-4" />}
        >
          Add
        </Button>
      </div>

      {/* Expense list */}
      {expenses.length === 0 ? (
        <EmptyState
          illustration={<Hati size={80} animate message="No bills yet!" />}
          title="No expenses yet"
          description="Add your first expense to start splitting."
        />
      ) : (
        <motion.div layout className="flex flex-col gap-2">
          <AnimatePresence mode="popLayout">
            {[...expenses].reverse().map((expense) => (
              <ExpenseCard
                key={expense.id}
                expense={expense}
                friends={friends}
                onRemove={() => removeExpense(expense.id)}
                onEdit={() => setEditing(expense)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <ExpenseForm isOpen={isAdding} onClose={() => setIsAdding(false)} />
      {editing && (
        <ExpenseForm isOpen onClose={() => setEditing(null)} existing={editing} />
      )}
    </section>
  );
}
