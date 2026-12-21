import React, { useState } from 'react';
import type { DrawSession } from '../types';
import { formatDrawTimestamp, formatSpinTime } from '../lib/formatDate';
import { playPeelSound, playRevealChime } from '../lib/sound';
import {
  ClockStampSvg,
  EyeClosedSvg,
  EyeOpenSvg,
  GiftBoxIllustration,
  ShuffleArrowsSvg,
  SoundOffSvg,
  SoundOnSvg,
  SparkleStarSvg,
  WaxSealSvg,
} from './CartoonIcons';

interface SimpleModeProps {
  participants: string[];
  session: DrawSession | null;
  muted: boolean;
  onToggleMute: () => void;
  onAssignAll: () => void;
  onReshuffle: () => void;
  onMarkCardRevealed: (index: number) => void;
  onBackToModes: () => void;
  onEditPlayers: () => void;
}

export const SimpleMode: React.FC<SimpleModeProps> = ({
  participants,
  session,
  muted,
  onToggleMute,
  onAssignAll,
  onReshuffle,
  onMarkCardRevealed,
  onBackToModes,
  onEditPlayers,
}) => {
  const [privacyEnabled, setPrivacyEnabled] = useState(true);
  const [peeledIndices, setPeeledIndices] = useState<Set<number>>(() => new Set());
  const [showMasterList, setShowMasterList] = useState(false);

  const hasAssignments = Boolean(session && session.mode === 'simple' && session.assignments.length > 0);

  const toggleCardPeel = (idx: number) => {
    const isCurrentlyPeeled = peeledIndices.has(idx);
    setPeeledIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        next.delete(idx);
      } else {
        next.add(idx);
      }
      return next;
    });
    if (!isCurrentlyPeeled) {
      playPeelSound(muted);
      onMarkCardRevealed(idx);
    }
  };

  const handleReshuffleClick = () => {
    setPeeledIndices(new Set());
    setShowMasterList(false);
    playRevealChime(muted);
    onReshuffle();
  };

  const handleAssignClick = () => {
    setPeeledIndices(new Set());
    setShowMasterList(false);
    playRevealChime(muted);
    onAssignAll();
  };

  return (
    <section className="space-y-4 animate-pop-in" aria-label="Simple Mode">
      {/* Arcade Launch Card before first draw */}
      {!hasAssignments && (
        <div className="comic-card relative overflow-hidden rounded-3xl bg-[#FFFDF7] p-6 text-center">
          <div className="candy-stripe absolute inset-x-0 top-0 h-2.5 border-b-2 border-[#1E2D24]" />
          <div className="mx-auto mt-2 flex h-24 w-24 items-center justify-center rounded-3xl border-[3px] border-[#1E2D24] bg-[#FDECEF] shadow-[4px_4px_0px_#1E2D24]">
            <GiftBoxIllustration className="h-18 w-18 animate-wiggle" variant="cranberry" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold text-[#1E2D24]">
            Simple Mode
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#1E2D24]/75">
            Ready to pair all <strong>{participants.length} players</strong> at once with zero self-draws.
          </p>

          <button
            type="button"
            onClick={handleAssignClick}
            className="comic-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D63447] px-6 py-4 font-display text-xl font-bold text-[#FFFDF7] active:translate-y-1"
          >
            <SparkleStarSvg className="h-6 w-6" />
            <span>Assign All Gifts</span>
          </button>

          <button
            type="button"
            onClick={onBackToModes}
            className="comic-btn-sm mt-3 w-full rounded-2xl bg-[#FDF6E7] py-3 font-display text-sm font-bold text-[#1E2D24] active:translate-y-1"
          >
            Switch Mode
          </button>
        </div>
      )}

      {/* Generated Pairings Board */}
      {hasAssignments && session && (
        <>
          {/* Control Strip */}
          <div className="comic-card rounded-3xl bg-[#FFFDF7] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold text-[#1E2D24]">
                  Gift Tag Pairings
                </h2>
                <div className="mt-1 inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E2D24] bg-[#FDF6E7] px-2.5 py-0.5 text-xs font-extrabold text-[#1E2D24]">
                  <ClockStampSvg className="h-3.5 w-3.5" />
                  <span>{formatDrawTimestamp(session.updatedAt)}</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleMute}
                  className="comic-btn-sm flex h-9 items-center gap-1 rounded-2xl bg-[#FDF6E7] px-2.5 text-xs font-extrabold text-[#1E2D24] active:translate-y-1"
                  aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
                  title={muted ? 'Unmute sounds' : 'Mute sounds'}
                >
                  {muted ? <SoundOffSvg className="h-4 w-4" /> : <SoundOnSvg className="h-4 w-4" />}
                  <span>{muted ? 'Muted' : 'SFX'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleReshuffleClick}
                  className="comic-btn-sm flex h-9 items-center gap-1.5 rounded-2xl bg-[#F7C948] px-3 font-display text-sm font-bold text-[#1E2D24] active:translate-y-1"
                >
                  <ShuffleArrowsSvg className="h-4 w-4" />
                  <span>Reshuffle</span>
                </button>
              </div>
            </div>

            {/* Privacy Cover Toggle & Master List Toggle */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setPrivacyEnabled((prev) => !prev);
                  setPeeledIndices(new Set());
                }}
                className={`comic-btn-sm flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold active:translate-y-1 ${
                  privacyEnabled
                    ? 'bg-[#1F6F4A] text-[#FFFDF7]'
                    : 'bg-[#FDF6E7] text-[#1E2D24]'
                }`}
              >
                {privacyEnabled ? (
                  <EyeClosedSvg className="h-4 w-4" />
                ) : (
                  <EyeOpenSvg className="h-4 w-4" />
                )}
                <span>{privacyEnabled ? 'Peel Privacy: ON' : 'Peel Privacy: OFF'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMasterList((v) => !v)}
                className={`comic-btn-sm flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold active:translate-y-1 ${
                  showMasterList
                    ? 'bg-[#D63447] text-[#FFFDF7]'
                    : 'bg-[#FDF6E7] text-[#1E2D24]'
                }`}
              >
                <EyeOpenSvg className="h-4 w-4" />
                <span>{showMasterList ? 'Hide Master List' : 'Master List'}</span>
              </button>
            </div>
          </div>

          {/* Verified Master List View */}
          {showMasterList && (
            <div className="comic-card rounded-3xl bg-[#FFFDF7] p-4 animate-pop-in">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#1E2D24]/30 pb-3">
                <h3 className="font-display text-lg font-bold text-[#1E2D24]">
                  Master List
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#1E2D24] bg-[#F7C948] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1E2D24]">
                  <ClockStampSvg className="h-3.5 w-3.5" />
                  <span>Drawn {formatDrawTimestamp(session.createdAt)}</span>
                </span>
              </div>
              <ul className="mt-3 divide-y-2 divide-dashed divide-[#1E2D24]/15">
                {session.assignments.map((item, idx) => (
                  <li
                    key={`${item.giver}-${idx}`}
                    className="flex items-center justify-between gap-2 py-2.5 text-sm font-bold"
                  >
                    <span className="truncate text-[#1E2D24]">
                      <strong className="font-display text-base">{item.giver}</strong>
                      <span className="mx-1.5 text-[#1E2D24]/60">→</span>
                      <strong className="font-display text-base text-[#D63447]">
                        {item.receiver}
                      </strong>
                    </span>
                    <span className="shrink-0 text-[11px] font-bold text-[#1E2D24]/55">
                      {formatSpinTime(item.revealedAt)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Illustrated Gift-Tag Cards */}
          <div className="grid grid-cols-1 gap-3">
            {session.assignments.map((item, idx) => {
              const isRevealed = !privacyEnabled || peeledIndices.has(idx);
              const boxVariant =
                idx % 3 === 0 ? 'cranberry' : idx % 3 === 1 ? 'pine' : 'gold';

              return (
                <article
                  key={`${item.giver}-${idx}`}
                  className="comic-card overflow-hidden rounded-3xl bg-[#FFFDF7]"
                >
                  {/* Top Gift-Tag Header */}
                  <div className="flex items-center justify-between border-b-2 border-[#1E2D24] bg-[#FDF6E7] px-4 py-2.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#1E2D24] bg-[#F7C948] font-display text-xs font-bold"
                        aria-hidden="true"
                      >
                        {idx + 1}
                      </span>
                      <span className="truncate font-display text-base font-bold text-[#1E2D24]">
                        {item.giver}
                      </span>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold text-[#1F6F4A]">
                      gives a gift to
                    </span>
                  </div>

                  {/* Body: Either Peel Privacy Sticker OR Revealed Recipient */}
                  <button
                    type="button"
                    onClick={() => {
                      if (privacyEnabled) toggleCardPeel(idx);
                    }}
                    disabled={!privacyEnabled}
                    className={`group relative block w-full text-left transition-transform ${
                      privacyEnabled ? 'cursor-pointer active:translate-y-0.5' : 'cursor-default'
                    }`}
                    aria-expanded={isRevealed}
                  >
                    {isRevealed ? (
                      <div className="flex items-center justify-between gap-3 bg-[#FFFDF7] px-4 py-4">
                        <div className="flex min-w-0 items-center gap-3">
                          <GiftBoxIllustration
                            className="h-12 w-12 shrink-0"
                            variant={boxVariant}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold uppercase tracking-wide text-[#1E2D24]/55">
                              Secret Recipient
                            </p>
                            <p className="truncate font-display text-2xl font-bold text-[#D63447]">
                              {item.receiver}
                            </p>
                          </div>
                        </div>
                        {privacyEnabled && (
                          <span className="shrink-0 rounded-xl border-2 border-[#1E2D24] bg-[#FDF6E7] px-2.5 py-1 text-xs font-extrabold text-[#1E2D24]">
                            Tap to Hide
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="candy-stripe relative px-4 py-4">
                        <div className="flex items-center justify-between gap-3 rounded-2xl border-[2.5px] border-[#1E2D24] bg-[#FFFDF7]/95 px-3.5 py-2.5 shadow-[2px_2px_0px_#1E2D24]">
                          <div className="flex items-center gap-2.5">
                            <WaxSealSvg className="h-9 w-9 shrink-0" />
                            <div>
                              <p className="font-display text-base font-bold text-[#1E2D24]">
                                Tap to Peel &amp; Reveal
                              </p>
                              <p className="text-xs font-bold text-[#1E2D24]/65">
                                Only {item.giver} should peek!
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </button>
                </article>
              );
            })}
          </div>

          {/* Footer Navigation */}
          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={onBackToModes}
              className="comic-btn-sm rounded-2xl bg-[#FFFDF7] py-3 font-display text-sm font-bold text-[#1E2D24] active:translate-y-1"
            >
              Switch Mode
            </button>
            <button
              type="button"
              onClick={onEditPlayers}
              className="comic-btn-sm rounded-2xl bg-[#FDF6E7] py-3 font-display text-sm font-bold text-[#1E2D24] active:translate-y-1"
            >
              Edit Players
            </button>
          </div>
        </>
      )}
    </section>
  );
};
