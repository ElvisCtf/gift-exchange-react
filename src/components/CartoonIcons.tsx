import React from 'react';

interface IconProps {
  className?: string;
}

export const GiftBoxIllustration: React.FC<{
  className?: string;
  variant?: 'cranberry' | 'pine' | 'gold';
}> = ({ className = 'w-12 h-12', variant = 'cranberry' }) => {
  const palette = {
    cranberry: { body: '#D63447', lid: '#E8485B', ribbon: '#F7C948' },
    pine: { body: '#1F6F4A', lid: '#28885C', ribbon: '#F7C948' },
    gold: { body: '#F7C948', lid: '#FAD66B', ribbon: '#D63447' },
  }[variant];

  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Ground offset shadow */}
      <rect x="16" y="34" width="52" height="38" rx="7" fill="#1E2D24" />
      {/* Box body */}
      <rect
        x="13"
        y="31"
        width="52"
        height="38"
        rx="6"
        fill={palette.body}
        stroke="#1E2D24"
        strokeWidth="3.5"
      />
      {/* Vertical ribbon */}
      <rect
        x="33"
        y="31"
        width="12"
        height="38"
        fill={palette.ribbon}
        stroke="#1E2D24"
        strokeWidth="3"
      />
      {/* Box lid */}
      <rect
        x="9"
        y="24"
        width="60"
        height="14"
        rx="5"
        fill={palette.lid}
        stroke="#1E2D24"
        strokeWidth="3.5"
      />
      <rect
        x="33"
        y="24"
        width="12"
        height="14"
        fill={palette.ribbon}
        stroke="#1E2D24"
        strokeWidth="3"
      />
      {/* Bouncy bow loops */}
      <path
        d="M39 24 C29 24 19 14 24 8 C29 3 36 12 39 21 Z"
        fill={palette.ribbon}
        stroke="#1E2D24"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M39 24 C49 24 59 14 54 8 C49 3 42 12 39 21 Z"
        fill={palette.ribbon}
        stroke="#1E2D24"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="39" cy="22" r="5" fill={palette.ribbon} stroke="#1E2D24" strokeWidth="3" />
    </svg>
  );
};

export const MiniWheelIllustration: React.FC<IconProps> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <circle cx="42" cy="44" r="30" fill="#1E2D24" />
    <circle cx="40" cy="42" r="30" fill="#FDF6E7" stroke="#1E2D24" strokeWidth="3.5" />
    <path d="M40 42 L40 12 A30 30 0 0 1 66 27 Z" fill="#D63447" />
    <path d="M40 42 L66 27 A30 30 0 0 1 66 57 Z" fill="#F7C948" />
    <path d="M40 42 L66 57 A30 30 0 0 1 40 72 Z" fill="#1F6F4A" />
    <path d="M40 42 L40 72 A30 30 0 0 1 14 57 Z" fill="#D63447" />
    <path d="M40 42 L14 57 A30 30 0 0 1 14 27 Z" fill="#FFFDF7" />
    <path d="M40 42 L14 27 A30 30 0 0 1 40 12 Z" fill="#1F6F4A" />
    <circle cx="40" cy="42" r="30" stroke="#1E2D24" strokeWidth="3.5" />
    <circle cx="40" cy="42" r="9" fill="#F7C948" stroke="#1E2D24" strokeWidth="3" />
    {/* Top brass pointer */}
    <path
      d="M32 4 L48 4 L40 20 Z"
      fill="#F7C948"
      stroke="#1E2D24"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const BrassPointerSvg: React.FC<{ className?: string; angle?: number }> = ({
  className = 'w-12 h-14',
  angle = 0,
}) => (
  <svg
    viewBox="0 0 56 66"
    fill="none"
    className={className}
    style={{
      transform: `rotate(${angle}deg)`,
      transformOrigin: '50% 24%',
      transition: 'transform 55ms cubic-bezier(0.22, 1, 0.36, 1)',
    }}
    aria-hidden="true"
  >
    {/* Offset ink shadow */}
    <path d="M12 10 L48 10 L30 60 Z" fill="#1E2D24" opacity="0.9" />
    {/* Brass flapper body */}
    <path
      d="M9 7 L47 7 L28 57 Z"
      fill="#F7C948"
      stroke="#1E2D24"
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Highlight stripe */}
    <path d="M17 13 L28 43 L24 13 Z" fill="#FFF2B2" />
    {/* Cranberry rivet */}
    <circle cx="28" cy="17" r="6" fill="#D63447" stroke="#1E2D24" strokeWidth="3.2" />
  </svg>
);

export const HollyBadgeSvg: React.FC<IconProps> = ({ className = 'w-8 h-6' }) => (
  <svg viewBox="0 0 48 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 17 C16 6 5 8 3 18 C10 18 14 25 24 20 Z"
      fill="#1F6F4A"
      stroke="#1E2D24"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <path
      d="M24 17 C32 6 43 8 45 18 C38 18 34 25 24 20 Z"
      fill="#1F6F4A"
      stroke="#1E2D24"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <circle cx="21" cy="19" r="4" fill="#D63447" stroke="#1E2D24" strokeWidth="2.4" />
    <circle cx="27" cy="19" r="4" fill="#D63447" stroke="#1E2D24" strokeWidth="2.4" />
    <circle cx="24" cy="14" r="4" fill="#E8485B" stroke="#1E2D24" strokeWidth="2.4" />
  </svg>
);

export const WaxSealSvg: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 3 L29 8 L36 6 L38 13 L45 16 L42 23 L46 29 L40 33 L40 40 L33 41 L29 46 L24 42 L19 46 L15 41 L8 40 L8 33 L2 29 L6 23 L3 16 L10 13 L12 6 L19 8 Z"
      fill="#D63447"
      stroke="#1E2D24"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="11" fill="#B52335" stroke="#F7C948" strokeWidth="2.2" />
    <path
      d="M24 16 L26 21 L31 22 L27 25.5 L28.2 31 L24 28.2 L19.8 31 L21 25.5 L17 22 L22 21 Z"
      fill="#F7C948"
      stroke="#1E2D24"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

export const SparkleStarSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 2 L17.2 10.8 L26 14 L17.2 17.2 L14 26 L10.8 17.2 L2 14 L10.8 10.8 Z"
      fill="#F7C948"
      stroke="#1E2D24"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const HistoryBookSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="3" width="16" height="18" rx="3" fill="#F7C948" stroke="#1E2D24" strokeWidth="2.3" />
    <path d="M8 8 H16 M8 12 H16 M8 16 H13" stroke="#1E2D24" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const ClockStampSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="#FFFDF7" stroke="#1E2D24" strokeWidth="2.3" />
    <path d="M12 7 V12 L15.5 14" stroke="#1E2D24" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SoundOnSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 9.5 H8 L13.5 5 V19 L8 14.5 H4 Z"
      fill="#F7C948"
      stroke="#1E2D24"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M17 9 C18.5 10.5 18.5 13.5 17 15" stroke="#1E2D24" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M19.5 6.5 C22 9.5 22 14.5 19.5 17.5" stroke="#1E2D24" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const SoundOffSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 9.5 H8 L13.5 5 V19 L8 14.5 H4 Z"
      fill="#E5D7BC"
      stroke="#1E2D24"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M17 9.5 L21 14.5 M21 9.5 L17 14.5" stroke="#D63447" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const ShuffleArrowsSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M16 4 L20 7.5 L16 11 M4 7.5 H9 C11.5 7.5 12.5 16.5 15 16.5 H20"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 13 L20 16.5 L16 20 M4 16.5 H9 C10.4 16.5 11.2 14.8 11.9 13 M13.4 9.5 C14 8.2 14.6 7.5 15.5 7.5 H20"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const LockShieldSvg: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="5" y="10.5" width="14" height="10.5" rx="3" fill="#F7C948" stroke="#1E2D24" strokeWidth="2.3" />
    <path d="M8.5 10.5 V7.5 A3.5 3.5 0 0 1 15.5 7.5 V10.5" stroke="#1E2D24" strokeWidth="2.3" strokeLinecap="round" />
    <circle cx="12" cy="15.5" r="1.6" fill="#1E2D24" />
  </svg>
);

export const EyeOpenSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M2.5 12 C5 7 8.5 5 12 5 C15.5 5 19 7 21.5 12 C19 17 15.5 19 12 19 C8.5 19 5 17 2.5 12 Z"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="12" r="3" fill="currentColor" />
  </svg>
);

export const EyeClosedSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3 12 C5.5 16 8.5 17.5 12 17.5 C15.5 17.5 18.5 16 21 12"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    <path d="M7 16 L5.5 19 M12 17.5 V20.5 M17 16 L18.5 19" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
  </svg>
);

export const ShareArrowSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 3 V15 M8 7 L12 3 L16 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5 12 V19 A2 2 0 0 0 7 21 H17 A2 2 0 0 0 19 19 V12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const DownloadAppSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 4 V15 M8 11 L12 15 L16 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M4 19 H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const PlusSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M12 5 V19 M5 12 H19" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const PencilSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 20 L5.5 14.5 L16.5 3.5 L20.5 7.5 L9.5 18.5 Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
  </svg>
);

export const TrashSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M4 7 H20 M9 4 H15 M6.5 7 L7.5 20 H16.5 L17.5 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckSvg: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12.5 L10 17.5 L19 7" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRightSvg: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path d="M5 12 H19 M13 6 L19 12 L13 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
