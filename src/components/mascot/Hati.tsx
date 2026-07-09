import { motion } from 'framer-motion';
import { clsx } from 'clsx';

// ── Hati the cat mascot ───────────────────────────────────────────────────────
// White tabby cat, drawn entirely in SVG

interface HatiProps {
  size?: number;
  className?: string;
  animate?: boolean;
  message?: string;
  variant?: 'default' | 'happy' | 'sleeping';
}

export function Hati({ size = 120, className, animate = true, message, variant = 'default' }: HatiProps) {
  return (
    <div className={clsx('flex flex-col items-center gap-3', className)}>
      <motion.div
        animate={animate ? { y: [0, -6, 0] } : undefined}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <HatiSvg size={size} variant={variant} />
      </motion.div>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="relative mt-4"
        >
          {/* Thought bubble trail pointing towards the cat above */}
          <div className="absolute -top-2.5 right-10 size-3.5 rounded-full glass-card" aria-hidden />
          <div className="absolute -top-6 right-8 size-2 rounded-full glass-card" aria-hidden />
          
          {/* Main thought bubble */}
          <div className="glass-card rounded-3xl px-5 py-3 text-sm font-medium text-[var(--text-primary)] text-center shadow-[var(--shadow-elev-1)] max-w-xs mx-auto">
            {animate ? (
              <motion.span
                variants={{
                  hidden: { opacity: 1 }, // Keep container visible, just stagger children
                  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.4 } }
                }}
                initial="hidden"
                animate="visible"
                aria-label={message}
                role="text"
              >
                {message.split(' ').map((word, i) => (
                  <motion.span
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 5 },
                      visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 200 } }
                    }}
                    className="inline-block mr-1"
                    aria-hidden="true"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.span>
            ) : (
              message
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ── SVG Cat Drawing ───────────────────────────────────────────────────────────

function HatiSvg({ size, variant }: { size: number; variant: HatiProps['variant'] }) {
  const isHappy = variant === 'happy';
  const isSleeping = variant === 'sleeping';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Hati the cat mascot"
      role="img"
    >
      {/* ── Shadow ── */}
      <ellipse cx="60" cy="112" rx="28" ry="5" fill="rgba(0,0,0,0.10)" />

      {/* ── Body ── */}
      <ellipse cx="60" cy="85" rx="26" ry="22" fill="white" stroke="#E8E0F0" strokeWidth="1.5" />

      {/* ── Belly patch ── */}
      <ellipse cx="60" cy="88" rx="14" ry="13" fill="#FDF5FF" />

      {/* ── Tabby body stripes ── */}
      <path d="M42 78 Q48 82 42 86" stroke="#DDD6EE" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M78 78 Q72 82 78 86" stroke="#DDD6EE" strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* ── Left ear ── */}
      <path d="M36 55 L30 40 L46 50 Z" fill="white" stroke="#E8E0F0" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M37 53 L32 42 L44 50 Z" fill="#FFC0CB" opacity="0.6" />

      {/* ── Right ear ── */}
      <path d="M84 55 L90 40 L74 50 Z" fill="white" stroke="#E8E0F0" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M83 53 L88 42 L76 50 Z" fill="#FFC0CB" opacity="0.6" />

      {/* ── Head ── */}
      <ellipse cx="60" cy="57" rx="26" ry="24" fill="white" stroke="#E8E0F0" strokeWidth="1.5" />

      {/* ── Forehead tabby stripe ── */}
      <path d="M52 38 Q60 35 68 38" stroke="#DDD6EE" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M55 34 Q60 32 65 34" stroke="#DDD6EE" strokeWidth="1.2" strokeLinecap="round" fill="none" />

      {/* ── Eyes ── */}
      {isSleeping ? (
        <>
          {/* Sleeping eyes (curved lines) */}
          <path d="M49 56 Q52 53 55 56" stroke="#6B5B95" strokeWidth="2" strokeLinecap="round" fill="none" />
          <path d="M65 56 Q68 53 71 56" stroke="#6B5B95" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Zzz */}
          <text x="78" y="46" fontSize="8" fill="#C084FC" fontWeight="bold">z</text>
          <text x="83" y="40" fontSize="10" fill="#A855F7" fontWeight="bold">z</text>
        </>
      ) : (
        <>
          {/* Normal/happy eyes */}
          <circle cx="52" cy="57" r="6" fill="#4A3F6B" />
          <circle cx="68" cy="57" r="6" fill="#4A3F6B" />
          {/* Iris highlight */}
          <circle cx="54" cy="55" r="2" fill="white" opacity="0.9" />
          <circle cx="70" cy="55" r="2" fill="white" opacity="0.9" />
          {/* Pupil */}
          <circle cx="52" cy="57" r="3.5" fill="#1A1530" />
          <circle cx="68" cy="57" r="3.5" fill="#1A1530" />
          {/* Sparkle */}
          <circle cx="54" cy="55" r="1.5" fill="white" />
          <circle cx="70" cy="55" r="1.5" fill="white" />
          {isHappy && (
            <>
              {/* Happy eyebrows */}
              <path d="M47 50 Q52 47 57 50" stroke="#6B5B95" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <path d="M63 50 Q68 47 73 50" stroke="#6B5B95" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </>
          )}
        </>
      )}

      {/* ── Nose ── */}
      <path d="M58 63 L60 65 L62 63 Q60 61 58 63 Z" fill="#FF9BB0" />

      {/* ── Mouth ── */}
      {isHappy ? (
        <path d="M57 66 Q60 70 63 66" stroke="#FF9BB0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      ) : (
        <path d="M57 66 Q60 68 63 66" stroke="#FF9BB0" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      )}

      {/* ── Whiskers ── */}
      <line x1="35" y1="62" x2="52" y2="64" stroke="#DDD6EE" strokeWidth="1" strokeLinecap="round" />
      <line x1="35" y1="66" x2="52" y2="66" stroke="#DDD6EE" strokeWidth="1" strokeLinecap="round" />
      <line x1="68" y1="64" x2="85" y2="62" stroke="#DDD6EE" strokeWidth="1" strokeLinecap="round" />
      <line x1="68" y1="66" x2="85" y2="66" stroke="#DDD6EE" strokeWidth="1" strokeLinecap="round" />

      {/* ── Left paw ── */}
      <ellipse cx="40" cy="104" rx="10" ry="7" fill="white" stroke="#E8E0F0" strokeWidth="1.5" />
      <ellipse cx="37" cy="106" rx="3" ry="2.5" fill="white" stroke="#E8E0F0" strokeWidth="1" />
      <ellipse cx="43" cy="106" rx="3" ry="2.5" fill="white" stroke="#E8E0F0" strokeWidth="1" />

      {/* ── Right paw ── */}
      <ellipse cx="80" cy="104" rx="10" ry="7" fill="white" stroke="#E8E0F0" strokeWidth="1.5" />
      <ellipse cx="77" cy="106" rx="3" ry="2.5" fill="white" stroke="#E8E0F0" strokeWidth="1" />
      <ellipse cx="83" cy="106" rx="3" ry="2.5" fill="white" stroke="#E8E0F0" strokeWidth="1" />

      {/* ── Tail ── */}
      <path
        d="M86 90 Q105 78 98 68 Q92 62 88 72"
        stroke="#E8E0F0"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M86 90 Q105 78 98 68 Q92 62 88 72"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Tail tip stripe */}
      <path
        d="M96 68 Q92 62 88 72"
        stroke="#DDD6EE"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

// ── Hati with standard messages ───────────────────────────────────────────────

export const HATI_MESSAGES = {
  welcome:   "Hi! I'm your CatHati buddy, created and maintained by James. Let's split bills the easy way! 🐱💸",
  empty:     'No bills yet! Add an expense to get started.',
  success:   'Purrfect! Everyone is settled! 🎉',
  calculating: "Let me do the math... 🔢",
} as const;
