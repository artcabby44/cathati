import { clsx } from 'clsx';
import type { AvatarColor } from '../../types';

// ── Avatar ────────────────────────────────────────────────────────────────────

interface AvatarProps {
  name: string;
  emoji: string;
  color: AvatarColor;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses = {
  xs: 'size-6  text-xs',
  sm: 'size-8  text-sm',
  md: 'size-10 text-base',
  lg: 'size-12 text-xl',
  xl: 'size-16 text-3xl',
};

export function Avatar({ name, emoji, color, size = 'md', className }: AvatarProps) {
  return (
    <div
      aria-label={name}
      title={name}
      className={clsx(
        'avatar-' + color,
        'inline-flex items-center justify-center rounded-full font-medium shrink-0 select-none',
        sizeClasses[size],
        className,
      )}
    >
      {emoji}
    </div>
  );
}

// ── AvatarGroup ───────────────────────────────────────────────────────────────

interface AvatarGroupProps {
  items: { name: string; emoji: string; color: AvatarColor }[];
  max?: number;
  size?: AvatarProps['size'];
}

export function AvatarGroup({ items, max = 4, size = 'sm' }: AvatarGroupProps) {
  const visible = items.slice(0, max);
  const overflow = items.length - max;

  return (
    <div className="flex -space-x-2">
      {visible.map((item, i) => (
        <Avatar
          key={i}
          {...item}
          size={size}
          className="ring-2 ring-[var(--bg-card)]"
        />
      ))}
      {overflow > 0 && (
        <div
          className={clsx(
            'inline-flex items-center justify-center rounded-full',
            'bg-[var(--bg-subtle)] border-2 border-[var(--bg-card)]',
            'text-[var(--text-secondary)] font-medium text-xs shrink-0',
            sizeClasses[size],
          )}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
