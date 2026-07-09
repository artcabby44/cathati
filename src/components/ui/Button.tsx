import { forwardRef } from 'react';
import { clsx } from 'clsx';

// ── Button ────────────────────────────────────────────────────────────────────

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:   'bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white shadow-sm',
  secondary: 'bg-[var(--brand-soft)] hover:bg-[var(--brand-soft)] text-[var(--brand)] hover:opacity-80',
  ghost:     'bg-transparent hover:bg-[var(--bg-subtle)] text-[var(--text-secondary)]',
  danger:    'bg-[var(--danger-soft)] hover:opacity-80 text-[var(--danger)]',
  outline:   'bg-transparent border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-8  px-3  text-sm  gap-1.5 rounded-xl',
  md: 'h-10 px-4  text-sm  gap-2   rounded-xl',
  lg: 'h-12 px-6  text-base gap-2  rounded-2xl',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', loading, icon, iconRight, fullWidth, className, children, disabled, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={clsx(
        'inline-flex items-center justify-center font-medium transition-all duration-150',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'active:scale-[0.97]',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" aria-hidden />
      ) : icon}
      {children}
      {!loading && iconRight}
    </button>
  ),
);

Button.displayName = 'Button';
