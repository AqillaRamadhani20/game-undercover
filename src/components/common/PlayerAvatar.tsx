import React from 'react';

interface PlayerAvatarProps {
  name?: string;
  avatar?: string;
  avatarImage?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  ringClassName?: string;
  bgClassName?: string;
  fallbackIndex?: number;
}

const SIZE_MAP = {
  xs: 'w-6 h-6 text-[10px]',
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-20 h-20 text-3xl',
};

/**
 * Consistent avatar renderer prioritizing uploaded profile photo with clean initial/emoji fallback.
 */
export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  name = '',
  avatar,
  avatarImage,
  size = 'md',
  ringClassName = 'border border-white/15',
  bgClassName = 'bg-slate-800',
  fallbackIndex = 0,
}) => {
  const trimmed = name.trim();
  const initial = trimmed ? trimmed.charAt(0).toUpperCase() : avatar || `P${fallbackIndex + 1}`;

  return (
    <div
      className={`rounded-full overflow-hidden flex items-center justify-center shrink-0 shadow-md ${SIZE_MAP[size]} ${bgClassName} ${ringClassName}`}
    >
      {avatarImage ? (
        <img src={avatarImage} alt={trimmed || 'Player'} className="w-full h-full object-cover" />
      ) : (
        <span className="font-heading font-black text-white select-none leading-none">
          {initial}
        </span>
      )}
    </div>
  );
};
