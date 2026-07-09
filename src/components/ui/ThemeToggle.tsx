import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export function ThemeToggle() {
  const { theme, toggleTheme } = useAppStore();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative size-9 rounded-xl flex items-center justify-center
                 bg-[var(--bg-subtle)] border border-[var(--border-default)]
                 hover:bg-[var(--bg-card)] transition-colors duration-150
                 focus-visible:outline-2 focus-visible:outline-[var(--brand)]"
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
        animate={{ scale: 1,   opacity: 1, rotate: 0 }}
        exit={{    scale: 0.5, opacity: 0, rotate: 30 }}
        transition={{ duration: 0.2 }}
        className="absolute"
      >
        {isDark ? (
          <Moon className="size-4 text-[var(--text-secondary)]" />
        ) : (
          <Sun className="size-4 text-[var(--text-secondary)]" />
        )}
      </motion.span>
    </button>
  );
}
