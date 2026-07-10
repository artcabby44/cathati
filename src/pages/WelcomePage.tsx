import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Users, Calculator, Printer } from 'lucide-react';
import { Hati, HATI_MESSAGES } from '../components/mascot/Hati';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { useAppStore } from '../store/useAppStore';

// ── Animation variants ────────────────────────────────────────────────────────

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

// ── Feature card data ─────────────────────────────────────────────────────────

const features = [
  {
    icon: <Users className="size-5" />,
    title: 'Add Friends',
    description: 'Add anyone to your group — no accounts needed.',
    color: 'var(--brand)',
    bg: 'var(--brand-soft)',
  },
  {
    icon: <Calculator className="size-5" />,
    title: 'Track Expenses',
    description: 'Log what was spent, who paid, and who joined.',
    color: 'var(--accent)',
    bg: 'var(--accent-soft)',
  },
  {
    icon: <Sparkles className="size-5" />,
    title: 'Auto Split',
    description: 'Instant minimum-transfer settlement calculations.',
    color: 'var(--success)',
    bg: 'var(--success-soft)',
  },
  {
    icon: <Printer className="size-5" />,
    title: 'Print Summary',
    description: 'Save or print a clean PDF of the final breakdown.',
    color: 'var(--warning)',
    bg: 'var(--warning-soft)',
  },
];

// ── WelcomePage ───────────────────────────────────────────────────────────────

export function WelcomePage() {
  const createSession = useAppStore((s) => s.createSession);
  const [sessionName, setSessionName] = useState('');
  const [eventName, setEventName] = useState('');
  const [error, setError] = useState('');

  function handleStart(e: React.FormEvent) {
    e.preventDefault();
    const name = sessionName.trim();
    if (!name) {
      setError('Please enter a session name.');
      return;
    }
    if (name.length < 2) {
      setError('Name must be at least 2 characters.');
      return;
    }
    createSession(name, eventName.trim() || undefined);
  }

  return (
    <div className="min-h-dvh gradient-bg-light dark:gradient-bg-dark flex flex-col">
      {/* ── Top bar ── */}
      <header className="sticky top-0 z-40 no-print">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🐱</span>
            <span className="font-bold text-[var(--text-primary)] tracking-tight">CatHati</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <motion.div
          className="w-full max-w-md flex flex-col items-center gap-8"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* ── Mascot ── */}
          <motion.div variants={item}>
            <Hati
              size={140}
              message={HATI_MESSAGES.welcome}
              animate
            />
          </motion.div>

          {/* ── Hero text ── */}
          <motion.div variants={item} className="text-center">
            <h1 className="text-4xl font-extrabold text-[var(--text-primary)] tracking-tight text-balance">
              Split bills,{' '}
              <span
                className="gradient-brand bg-clip-text text-transparent"
                style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                not friendships
              </span>
            </h1>
            <p className="mt-3 text-[var(--text-secondary)] text-pretty leading-relaxed">
              No sign-up. No server. Just quick, fair math for trips, dinners, and group outings.
            </p>
          </motion.div>

          {/* ── Session form ── */}
          <motion.div variants={item} className="w-full">
            <div className="glass-card rounded-3xl p-6">
              <h2 className="font-semibold text-[var(--text-primary)] mb-4">
                Start a new session
              </h2>
              <form onSubmit={handleStart} className="flex flex-col gap-4" noValidate>
                <Input
                  id="session-name"
                  label="Session name *"
                  placeholder="e.g. Beach Trip, Pizza Night…"
                  value={sessionName}
                  onChange={(e) => { setSessionName(e.target.value); setError(''); }}
                  error={error}
                  autoFocus
                  maxLength={60}
                />
                <Input
                  id="event-name"
                  label="Event name (optional)"
                  placeholder="e.g. John's Birthday Party"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                  maxLength={80}
                />
                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  icon={<Sparkles className="size-4" />}
                  className="mt-1"
                >
                  Let's Split!
                </Button>
              </form>
            </div>
          </motion.div>

          {/* ── Features grid ── */}
          <motion.div variants={item} className="w-full grid grid-cols-2 gap-3">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="glass-card rounded-2xl p-4 flex flex-col gap-2"
              >
                <div
                  className="size-9 rounded-xl flex items-center justify-center"
                  style={{ background: feat.bg, color: feat.color }}
                >
                  {feat.icon}
                </div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{feat.title}</p>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </motion.div>

          {/* ── Footer note ── */}
          <motion.p variants={item} className="text-xs text-[var(--text-muted)] text-center">
            100% private — nothing leaves your browser 🔒 Developed by: Logic Yard -Devjames
          </motion.p>
        </motion.div>
      </main>
    </div>
  );
}
