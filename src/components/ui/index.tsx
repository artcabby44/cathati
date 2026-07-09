import { clsx } from 'clsx';

// ── Badge ─────────────────────────────────────────────────────────────────────

type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'brand' | 'accent';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
  success: 'bg-[var(--success-soft)] text-[var(--success)]',
  warning: 'bg-[var(--warning-soft)] text-[var(--warning)]',
  danger:  'bg-[var(--danger-soft)]  text-[var(--danger)]',
  brand:   'bg-[var(--brand-soft)]   text-[var(--brand)]',
  accent:  'bg-[var(--accent-soft)]  text-[var(--accent)]',
};

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded-full',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}

// ── Divider ───────────────────────────────────────────────────────────────────

interface DividerProps {
  label?: string;
  className?: string;
}

export function Divider({ label, className }: DividerProps) {
  if (!label) {
    return <hr className={clsx('border-[var(--border-default)]', className)} />;
  }
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <hr className="flex-1 border-[var(--border-default)]" />
      <span className="text-xs text-[var(--text-muted)] shrink-0">{label}</span>
      <hr className="flex-1 border-[var(--border-default)]" />
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

const paddingClasses = {
  none: '',
  sm:   'p-3',
  md:   'p-4',
  lg:   'p-6',
};

export function Card({ children, className, padding = 'md', glass = true, hover, onClick }: CardProps) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      onClick={onClick}
      className={clsx(
        glass ? 'glass-card' : 'bg-[var(--bg-subtle)]',
        'rounded-2xl',
        paddingClasses[padding],
        hover && 'hover:shadow-[var(--shadow-elev-2)] transition-shadow duration-200 cursor-pointer',
        onClick && 'w-full text-left',
        className,
      )}
    >
      {children}
    </Tag>
  );
}

// ── EmptyState ────────────────────────────────────────────────────────────────

interface EmptyStateProps {
  illustration?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ illustration, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 px-4 text-center">
      {illustration && <div className="mb-2">{illustration}</div>}
      <p className="font-semibold text-[var(--text-primary)]">{title}</p>
      {description && <p className="text-sm text-[var(--text-secondary)] max-w-xs text-balance">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
