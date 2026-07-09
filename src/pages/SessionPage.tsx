import { motion } from 'framer-motion';
import { BarChart3, ChevronRight } from 'lucide-react';
import { FriendsPanel } from '../components/features/FriendsPanel';
import { ExpensesPanel } from '../components/features/ExpensesPanel';
import { Button } from '../components/ui/Button';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { formatPeso } from '../lib/calculator';
import { useAppStore } from '../store/useAppStore';

// ── SessionPage ───────────────────────────────────────────────────────────────

export function SessionPage() {
  const session  = useAppStore((s) => s.session);
  const friends  = useAppStore((s) => s.friends);
  const expenses = useAppStore((s) => s.expenses);
  const setView  = useAppStore((s) => s.setView);
  const resetSession = useAppStore((s) => s.resetSession);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  // Can view summary only if there are friends and expenses
  const canSummarize = friends.length > 0 && expenses.length > 0;

  return (
    <div className="min-h-dvh gradient-bg-light dark:gradient-bg-dark flex flex-col">
      {/* ── Top bar ── */}
      <header className="sticky top-0 z-40 no-print glass-panel border-b border-[var(--border-default)]">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
          {/* Logo */}
          <button
            onClick={resetSession}
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
            aria-label="Go back to welcome"
          >
            <span className="text-xl">🐱</span>
            <span className="font-bold text-[var(--text-primary)] tracking-tight hidden sm:block">CatHati</span>
          </button>

          {/* Session info */}
          <div className="flex-1 min-w-0 px-2">
            <p className="font-semibold text-sm text-[var(--text-primary)] truncate">{session?.name}</p>
            {session?.eventName && (
              <p className="text-xs text-[var(--text-muted)] truncate">{session.eventName}</p>
            )}
          </div>

          {/* Total pill */}
          {total > 0 && (
            <div className="hidden sm:flex items-center gap-1 bg-[var(--brand-soft)] text-[var(--brand)] px-3 py-1.5 rounded-full text-sm font-bold shrink-0">
              {formatPeso(total)}
            </div>
          )}

          <ThemeToggle />
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6 flex flex-col gap-6">
        {/* ── Live total bar (mobile) ── */}
        {total > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="sm:hidden glass-card rounded-2xl px-4 py-3 flex items-center justify-between"
          >
            <span className="text-sm text-[var(--text-secondary)]">Total</span>
            <span className="font-bold text-[var(--brand)] text-lg">{formatPeso(total)}</span>
          </motion.div>
        )}

        {/* ── Friends panel ── */}
        <section>
          <FriendsPanel />
        </section>

        {/* ── Expenses panel ── */}
        <section>
          <ExpensesPanel />
        </section>

        {/* ── Calculate CTA ── */}
        <div className="pb-8">
          {canSummarize ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Button
                size="lg"
                fullWidth
                onClick={() => setView('summary')}
                icon={<BarChart3 className="size-5" />}
                iconRight={<ChevronRight className="size-4" />}
                className="shadow-[var(--shadow-elev-2)]"
              >
                Calculate & Split
              </Button>
            </motion.div>
          ) : (
            <div className="glass-card rounded-2xl px-4 py-3 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                {friends.length === 0
                  ? '👆 Add at least one friend to get started'
                  : '👆 Add at least one expense to calculate'}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
