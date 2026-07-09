import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomePage } from './pages/WelcomePage';
import { SessionPage } from './pages/SessionPage';
import { SummaryPage } from './pages/SummaryPage';
import { useAppStore } from './store/useAppStore';

// ── Page transition variants ──────────────────────────────────────────────────

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' as const } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.2, ease: 'easeIn' as const } },
};

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const view     = useAppStore((s) => s.view);
  const setTheme = useAppStore((s) => s.setTheme);

  // Sync theme on mount with system preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const preferred = mq.matches ? 'dark' : 'light';
    setTheme(preferred);

    const listener = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'dark' : 'light');
    };
    mq.addEventListener('change', listener);
    return () => mq.removeEventListener('change', listener);
  }, [setTheme]);

  return (
    <AnimatePresence mode="wait">
      {view === 'welcome' && (
        <motion.div key="welcome" {...pageVariants}>
          <WelcomePage />
        </motion.div>
      )}
      {view === 'session' && (
        <motion.div key="session" {...pageVariants}>
          <SessionPage />
        </motion.div>
      )}
      {view === 'summary' && (
        <motion.div key="summary" {...pageVariants}>
          <SummaryPage />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
