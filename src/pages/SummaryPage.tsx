import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Printer, RotateCcw, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Hati, HATI_MESSAGES } from '../components/mascot/Hati';
import { Avatar } from '../components/ui/Avatar';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/index';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { formatPeso, calculateSplits } from '../lib/calculator';
import { useAppStore } from '../store/useAppStore';
import { clsx } from 'clsx';

// ── Animation variants ────────────────────────────────────────────────────────

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

// ── SummaryPage ───────────────────────────────────────────────────────────────

export function SummaryPage() {
  const session  = useAppStore((s) => s.session);
  const friends  = useAppStore((s) => s.friends);
  const expenses = useAppStore((s) => s.expenses);
  const setView  = useAppStore((s) => s.setView);
  const resetSession = useAppStore((s) => s.resetSession);

  const result = useMemo(
    () => calculateSplits(friends, expenses),
    [friends, expenses],
  );

  const settled = result.settlements.length === 0 && expenses.length > 0;
  const date = session ? new Date(session.createdAt).toLocaleDateString('en-PH', {
    year: 'numeric', month: 'long', day: 'numeric',
  }) : '';

  function handlePrint() {
    // A small delay helps prevent bugs on mobile browsers where
    // synchronous window.print() inside synthetic events can be ignored.
    setTimeout(() => {
      window.print();
    }, 50);
  }

  return (
    <div className="min-h-dvh print:min-h-0 print:block gradient-bg-light dark:gradient-bg-dark flex flex-col">
      {/* ── Top bar ── */}
      <header className="sticky top-0 z-40 no-print">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setView('session')}
            icon={<RotateCcw className="size-4" />}
            className="gap-1.5"
          >
            Back
          </Button>
          <div className="flex-1 text-center">
            <p className="font-bold text-[var(--text-primary)] text-sm">{session?.name}</p>
            {session?.eventName && (
              <p className="text-xs text-[var(--text-muted)]">{session.eventName}</p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handlePrint}
              icon={<Printer className="size-4" />}
            >
              Print
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 print:block max-w-2xl mx-auto w-full px-4 py-8">
        {/* ── Print header (only visible when printing) ── */}
        <div className="hidden print:block print-card rounded-2xl p-6 mb-6 text-center">
          <h1 className="text-2xl font-bold">🐱 CatHati — Bill Summary</h1>
          <p className="text-lg font-semibold mt-1">{session?.name}</p>
          {session?.eventName && <p className="text-sm text-gray-600">{session.eventName}</p>}
          <p className="text-sm text-gray-500 mt-1">{date}</p>
        </div>

        <motion.div
          className="flex flex-col gap-6"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* ── Mascot ── */}
          <motion.div variants={item} className="flex justify-center no-print">
            {settled ? (
              <Hati size={100} variant="happy" animate message={HATI_MESSAGES.success} />
            ) : expenses.length === 0 ? (
              <Hati size={100} animate message="No expenses to summarize!" />
            ) : (
              <Hati size={100} animate message="Here's the breakdown 🧮" />
            )}
          </motion.div>

          {/* ── Session info ── */}
          <motion.div variants={item}>
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-primary)]">{session?.name}</h2>
                  {session?.eventName && (
                    <p className="text-sm text-[var(--text-secondary)]">{session.eventName}</p>
                  )}
                  <p className="text-xs text-[var(--text-muted)] mt-1">{date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[var(--text-muted)]">Total spent</p>
                  <p className="text-2xl font-extrabold text-[var(--brand)]">
                    {formatPeso(result.totalExpenses)}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'} · {friends.length} {friends.length === 1 ? 'person' : 'people'}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Per person breakdown ── */}
          {result.perPerson.length > 0 && (
            <motion.div variants={item}>
              <h3 className="font-semibold text-[var(--text-primary)] mb-3">Individual Breakdown</h3>
              <div className="flex flex-col gap-2">
                {result.perPerson.map(({ friend, totalPaid, fairShare, balance }) => (
                  <div
                    key={friend.id}
                    className="glass-card rounded-2xl p-4 flex items-center gap-3"
                  >
                    <Avatar {...friend} size="md" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[var(--text-primary)]">{friend.name}</p>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                        Paid {formatPeso(totalPaid)} · Share {formatPeso(fairShare)}
                      </p>
                    </div>
                    {/* Balance indicator */}
                    <div className={clsx(
                      'flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold shrink-0',
                      balance > 0.005
                        ? 'bg-[var(--success-soft)] text-[var(--success)]'
                        : balance < -0.005
                        ? 'bg-[var(--danger-soft)] text-[var(--danger)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--text-muted)]',
                    )}>
                      {balance > 0.005 ? (
                        <TrendingUp className="size-3.5" />
                      ) : balance < -0.005 ? (
                        <TrendingDown className="size-3.5" />
                      ) : (
                        <Minus className="size-3.5" />
                      )}
                      {balance > 0.005
                        ? `+${formatPeso(balance)}`
                        : balance < -0.005
                        ? `-${formatPeso(balance)}`
                        : 'Settled'}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── Expenses list (for print) ── */}
          {expenses.length > 0 && (
            <motion.div variants={item} className="hidden print:block">
              <h3 className="font-semibold mb-3">Expenses</h3>
              <div className="flex flex-col gap-2">
                {expenses.map((expense) => {
                  const payer = friends.find((f) => f.id === expense.paidById);
                  return (
                    <div key={expense.id} className="print-card rounded-xl p-3 flex items-center gap-3">
                      <span className="flex-1 text-sm">{expense.title}</span>
                      <span className="text-xs text-gray-500">Paid by {payer?.name ?? '?'}</span>
                      <span className="font-bold text-sm">{formatPeso(expense.amount)}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ── Settlements ── */}
          <motion.div variants={item}>
            <h3 className="font-semibold text-[var(--text-primary)] mb-3">Settlement Plan</h3>

            {expenses.length === 0 ? (
              <EmptyState
                title="No expenses to settle"
                description="Add expenses on the previous screen and come back."
              />
            ) : result.settlements.length === 0 ? (
              <div className="glass-card rounded-2xl p-6 text-center">
                <p className="text-4xl mb-2">🎉</p>
                <p className="font-semibold text-[var(--text-primary)]">All settled!</p>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  No payments needed — everyone's even.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {result.settlements.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                    className="glass-card rounded-2xl p-4 flex items-center gap-3"
                  >
                    {/* From */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Avatar {...s.from} size="sm" />
                      <span className="font-medium text-sm text-[var(--text-primary)] truncate">
                        {s.from.name}
                      </span>
                    </div>

                    {/* Arrow + amount */}
                    <div className="flex flex-col items-center shrink-0">
                      <span className="font-bold text-[var(--brand)] text-sm">{formatPeso(s.amount)}</span>
                      <ArrowRight className="size-4 text-[var(--text-muted)]" />
                    </div>

                    {/* To */}
                    <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
                      <span className="font-medium text-sm text-[var(--text-primary)] truncate">
                        {s.to.name}
                      </span>
                      <Avatar {...s.to} size="sm" />
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* ── Members list (print) ── */}
          {friends.length > 0 && (
            <motion.div variants={item} className="hidden print:block">
              <h3 className="font-semibold mb-2">Members ({friends.length})</h3>
              <p className="text-sm">{friends.map((f) => f.name).join(', ')}</p>
            </motion.div>
          )}

          {/* ── Actions ── */}
          <motion.div variants={item} className="flex gap-3 no-print pb-8">
            <Button
              variant="outline"
              fullWidth
              onClick={handlePrint}
              icon={<Printer className="size-4" />}
            >
              Print / Save PDF
            </Button>
            <Button
              variant="danger"
              fullWidth
              onClick={resetSession}
              icon={<RotateCcw className="size-4" />}
            >
              New Session
            </Button>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
