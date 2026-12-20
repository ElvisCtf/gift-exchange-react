import React from 'react';
import type { GameMode } from '../types';
import { GiftBoxIllustration, MiniWheelIllustration } from './CartoonIcons';

interface ModeSelectorProps {
  participantCount: number;
  onSelectMode: (mode: GameMode) => void;
  onBackToSetup: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  participantCount,
  onSelectMode,
  onBackToSetup,
}) => {
  return (
    <section className="space-y-4 animate-pop-in" aria-label="Choose Game Mode">
      <div className="comic-card rounded-3xl bg-[#FFFDF7] p-5 text-center">
        <span className="inline-block rounded-full border-2 border-[#1E2D24] bg-[#1F6F4A] px-3.5 py-1 font-display text-sm font-bold text-[#FFFDF7] shadow-[2px_2px_0px_#1E2D24]">
          {participantCount} Players Ready
        </span>
        <h2 className="mt-2 font-display text-2xl font-bold text-[#1E2D24]">
          How Shall We Draw?
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#1E2D24]/75">
          Every match is guaranteed self-draw-free with zero dead ends.
        </p>
      </div>

      {/* Mode 1: Simple Mode */}
      <button
        type="button"
        onClick={() => onSelectMode('simple')}
        className="comic-btn group block w-full rounded-3xl bg-[#FFFDF7] p-5 text-left active:translate-y-1"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-[#1E2D24] bg-[#FDECEF] shadow-[3px_3px_0px_#1E2D24]">
            <GiftBoxIllustration className="h-14 w-14" variant="cranberry" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-lg border-2 border-[#1E2D24] bg-[#F7C948] px-2 py-0.5 font-display text-xs font-bold text-[#1E2D24]">
              Mode 1 • Instant Match
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-[#1E2D24]">
              Simple Mode
            </h3>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#1E2D24]/75">
              Assign all gifts at once on illustrated gift-tag cards with optional Tap-to-Peel privacy covers.
            </p>
          </div>
        </div>
      </button>

      {/* Mode 2: Prize Wheel Mode */}
      <button
        type="button"
        onClick={() => onSelectMode('wheel')}
        className="comic-btn group block w-full rounded-3xl bg-[#FFFDF7] p-5 text-left active:translate-y-1"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-[2.5px] border-[#1E2D24] bg-[#EAF7EF] shadow-[3px_3px_0px_#1E2D24]">
            <MiniWheelIllustration className="h-14 w-14" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-block rounded-lg border-2 border-[#1E2D24] bg-[#D63447] px-2 py-0.5 font-display text-xs font-bold text-[#FFFDF7]">
              Mode 2 • Pass &amp; Spin
            </span>
            <h3 className="mt-1 font-display text-xl font-bold text-[#1E2D24]">
              Prize Wheel Mode
            </h3>
            <p className="mt-1 text-sm font-semibold leading-snug text-[#1E2D24]/75">
              Pass the phone and spin the holiday game-show wheel one player at a time with confetti &amp; privacy screens.
            </p>
          </div>
        </div>
      </button>

      <button
        type="button"
        onClick={onBackToSetup}
        className="comic-btn-sm w-full rounded-2xl bg-[#FDF6E7] py-3 font-display text-base font-bold text-[#1E2D24] active:translate-y-1"
      >
        Edit Player List
      </button>
    </section>
  );
};
