import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Trash2, Pencil, Check, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Avatar } from '../ui/Avatar';
import { EmptyState } from '../ui/index';
import { Hati } from '../mascot/Hati';
import { useAppStore } from '../../store/useAppStore';
import type { Friend, AvatarColor } from '../../types';
import { AVATAR_COLORS } from '../../types';

// ── Emoji options ─────────────────────────────────────────────────────────────

const EMOJI_OPTIONS = [
  '😊','😎','🥳','🤩','🌟','🎉','🐱','🦊','🐧','🦄','🌺','🍕',
  '🍣','🎸','🏄','🌈','🎯','🔥','💎','🚀','🌙','⭐','🎀','🐸',
];

// ── FriendForm (add / edit) ───────────────────────────────────────────────────

interface FriendFormProps {
  isOpen: boolean;
  onClose: () => void;
  existing?: Friend;
}

function FriendForm({ isOpen, onClose, existing }: FriendFormProps) {
  const addFriend    = useAppStore((s) => s.addFriend);
  const updateFriend = useAppStore((s) => s.updateFriend);

  const [name,  setName]  = useState(existing?.name  ?? '');
  const [emoji, setEmoji] = useState(existing?.emoji ?? '😊');
  const [color, setColor] = useState<AvatarColor>(existing?.color ?? 'rose');
  const [error, setError] = useState('');

  function reset() {
    setName(''); setEmoji('😊'); setColor('rose'); setError('');
  }

  function handleClose() { reset(); onClose(); }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError('Name is required.'); return; }
    if (trimmed.length < 2) { setError('Name must be at least 2 characters.'); return; }

    if (existing) {
      updateFriend({ ...existing, name: trimmed, emoji, color });
    } else {
      addFriend(trimmed, emoji, color);
    }
    handleClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={existing ? 'Edit friend' : 'Add a friend'}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {/* Preview */}
        <div className="flex justify-center">
          <Avatar name={name || '?'} emoji={emoji} color={color} size="xl" />
        </div>

        {/* Name */}
        <Input
          id="friend-name"
          label="Name *"
          placeholder="e.g. Maria"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(''); }}
          error={error}
          autoFocus
          maxLength={40}
        />

        {/* Emoji picker */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-[var(--text-primary)]">Emoji</p>
          <div className="grid grid-cols-8 gap-1.5">
            {EMOJI_OPTIONS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={`size-8 flex items-center justify-center rounded-xl text-base
                  hover:bg-[var(--bg-subtle)] transition-colors
                  ${emoji === e ? 'bg-[var(--brand-soft)] ring-2 ring-[var(--brand)]' : ''}`}
                aria-label={`Emoji ${e}`}
                aria-pressed={emoji === e}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Color picker */}
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-[var(--text-primary)]">Color</p>
          <div className="flex gap-2 flex-wrap">
            {AVATAR_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`size-7 rounded-full avatar-${c} flex items-center justify-center
                  ring-offset-2 ring-offset-[var(--bg-card)] transition-all
                  ${color === c ? 'ring-2 ring-[var(--brand)] scale-110' : 'hover:scale-105'}`}
                aria-label={`Color ${c}`}
                aria-pressed={color === c}
              >
                {color === c && <Check className="size-3 text-white" strokeWidth={3} />}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={handleClose} fullWidth>
            Cancel
          </Button>
          <Button type="submit" fullWidth icon={existing ? <Check className="size-4" /> : <UserPlus className="size-4" />}>
            {existing ? 'Save changes' : 'Add friend'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

// ── FriendCard ────────────────────────────────────────────────────────────────

interface FriendCardProps {
  friend: Friend;
  onEdit: () => void;
  onRemove: () => void;
}

function FriendCard({ friend, onEdit, onRemove }: FriendCardProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
      className="glass-card rounded-2xl p-3 flex items-center gap-3 group"
    >
      <Avatar name={friend.name} emoji={friend.emoji} color={friend.color} size="md" />

      <span className="flex-1 font-medium text-sm text-[var(--text-primary)] truncate">
        {friend.name}
      </span>

      {confirming ? (
        <div className="flex items-center gap-1">
          <span className="text-xs text-[var(--danger)] mr-1">Remove?</span>
          <Button
            variant="danger"
            size="sm"
            onClick={() => { onRemove(); setConfirming(false); }}
            icon={<Check className="size-3" />}
            className="!h-7 !px-2"
          >
            Yes
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirming(false)}
            icon={<X className="size-3" />}
            className="!h-7 !px-2"
          >
            No
          </Button>
        </div>
      ) : (
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            aria-label={`Edit ${friend.name}`}
            icon={<Pencil className="size-3.5" />}
            className="!h-7 !px-2"
          />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirming(true)}
            aria-label={`Remove ${friend.name}`}
            icon={<Trash2 className="size-3.5 text-[var(--danger)]" />}
            className="!h-7 !px-2"
          />
        </div>
      )}
    </motion.div>
  );
}

// ── FriendsPanel ──────────────────────────────────────────────────────────────

export function FriendsPanel() {
  const friends    = useAppStore((s) => s.friends);
  const removeFriend = useAppStore((s) => s.removeFriend);
  const [isAdding, setIsAdding]   = useState(false);
  const [editing,  setEditing]   = useState<Friend | null>(null);

  return (
    <section aria-label="Friends">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold text-[var(--text-primary)] flex items-center gap-2">
          <span>Friends</span>
          {friends.length > 0 && (
            <span className="text-xs font-medium bg-[var(--brand-soft)] text-[var(--brand)] px-2 py-0.5 rounded-full">
              {friends.length}
            </span>
          )}
        </h2>
        <Button
          size="sm"
          onClick={() => setIsAdding(true)}
          icon={<UserPlus className="size-4" />}
        >
          Add
        </Button>
      </div>

      {/* Friends list */}
      {friends.length === 0 ? (
        <EmptyState
          illustration={<Hati size={80} animate message="No friends yet!" />}
          title="Add your first friend"
          description="Add everyone who's splitting the bill."
        />
      ) : (
        <motion.div layout className="flex flex-col gap-2">
          <AnimatePresence mode="popLayout">
            {friends.map((f) => (
              <FriendCard
                key={f.id}
                friend={f}
                onEdit={() => setEditing(f)}
                onRemove={() => removeFriend(f.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Add modal */}
      <FriendForm isOpen={isAdding} onClose={() => setIsAdding(false)} />

      {/* Edit modal */}
      {editing && (
        <FriendForm
          isOpen
          onClose={() => setEditing(null)}
          existing={editing}
        />
      )}
    </section>
  );
}
