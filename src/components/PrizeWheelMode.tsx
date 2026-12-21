import React, { useCallback, useMemo, useState } from 'react';
import type { DrawSession } from '../types';
import { formatDrawTimestamp, formatSpinTime } from '../lib/formatDate';
import { playRevealChime } from '../lib/sound';
import {
  ArrowRightSvg,
  ClockStampSvg,
  EyeOpenSvg,
  GiftBoxIllustration,
  LockShieldSvg,
  SoundOffSvg,
  SoundOnSvg,
  SparkleStarSvg,
} from './CartoonIcons';
import { PrizeWheelCanvas } from './PrizeWheelCanvas';

interface PrizeWheelModeProps {
  session: DrawSession;
  muted: boolean;
  onToggleMute: () => void;
  onSpinRevealed: (turnIndex: number) => void;
  onAdvanceTurn: () => void;
  onStartNewDraw: () => void;
  onOpenHistory: () => void;
  onCelebration: () => void;
}

type TurnStage = 'ready-to-spin' | 'spinning' | 'revealed';

export const PrizeWheelMode: React.FC<PrizeWheelModeProps> = ({
  session,
  muted,
  onToggleMute,
  onSpinRevealed,
  onAdvanceTurn,
  onStartNewDraw,
  onOpenHistory,
  onCelebration,
}) => {
  const isCompleted = session.status === 'completed';
  const currentTurn = session.assignments[session.currentTurnIndex];

  const [stage, setStage] = useState<TurnStage>(() => {
    if (isCompleted) return 'revealed';
    if (currentTurn?.revealedAt) return 'revealed';
    return 'ready-to-spin';
  });
  const [spinTrigger, setSpinTrigger] = useState(0);
  const [confirmMasterOpen, setConfirmMasterOpen] = useState(false);
  const [masterRevealed, setMasterRevealed] = useState(false);

  // Remaining unclaimed recipients on the wheel:
  // Anyone already revealed in earlier turns is removed!
  const remainingRecipients = useMemo(() => {
    const claimed = new Set<string>();
    session.assignments.forEach((a, idx) => {
      if (idx < session.currentTurnIndex || (idx === session.currentTurnIndex && stage === 'revealed')) {
        // Keep current turn's target on the wheel while spinning; only remove strictly prior claimed turns
      }
      if (idx < session.currentTurnIndex && a.revealedAt) {
        claimed.add(a.receiver);
      }
    });
    return session.participants.filter((name) => !claimed.has(name));
  }, [session.assignments, session.currentTurnIndex, session.participants, stage]);

  const handleTriggerSpin = () => {
    if (stage !== 'ready-to-spin') return;
    setStage('spinning');
    setSpinTrigger((n) => n + 1);
  };

  const handleSpinEnd = useCallback(() => {
    playRevealChime(muted);
    onCelebration();
    onSpinRevealed(session.currentTurnIndex);
    setStage('revealed');
  }, [muted, onCelebration, onSpinRevealed, session.currentTurnIndex]);

  const handleNextPlayer = () => {
    onAdvanceTurn();
    setStage('ready-to-spin');
  };

  // Completed State
  if (isCompleted) {
    return (
      <section className="space-y-4 animate-pop-in" aria-label="Draw Completed">
        <div className="comic-card relative overflow-hidden rounded-3xl bg-[#FFFDF7] p-6 text-center">
          <div className="candy-stripe-pine absolute inset-x-0 top-0 h-2.5 border-b-2 border-[#1E2D24]" />

          <div className="mx-auto mt-2 flex h-24 w-24 items-center justify-center rounded-3xl border-[3px] border-[#1E2D24] bg-[#EAF7EF] shadow-[4px_4px_0px_#1E2D24]">
            <GiftBoxIllustration className="h-18 w-18" variant="pine" />
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-[#1E2D24]">
            All Gifts Assigned!
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#1E2D24]/75">
            Everyone has spun the wheel and received their secret match. This draw is archived in Past Draws.
          </p>

          <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E2D24] bg-[#F7C948] px-3 py-1 text-xs font-extrabold text-[#1E2D24] shadow-[2px_2px_0px_#1E2D24]">
            <ClockStampSvg className="h-3.5 w-3.5" />
            <span>Completed {formatDrawTimestamp(session.completedAt ?? session.updatedAt)}</span>
          </div>

          {/* Hidden Master List behind confirmation prompt */}
          {!masterRevealed ? (
            <div className="mt-5">
              {!confirmMasterOpen ? (
                <button
                  type="button"
                  onClick={() => setConfirmMasterOpen(true)}
                  className="comic-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FDF6E7] px-5 py-3.5 font-display text-base font-bold text-[#1E2D24] active:translate-y-1"
                >
                  <LockShieldSvg className="h-5 w-5" />
                  <span>Unlock Host Master List</span>
                </button>
              ) : (
                <div className="rounded-2xl border-[2.5px] border-[#1E2D24] bg-[#FDECEF] p-4 text-left animate-pop-in">
                  <p className="font-display text-base font-bold text-[#D63447]">
                    Spoiler Warning!
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#1E2D24]/80">
                    This reveals every player&apos;s Secret Santa match. Make sure nobody else is peeking!
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmMasterOpen(false)}
                      className="comic-btn-sm rounded-xl bg-[#FFFDF7] py-2 font-display text-sm font-bold text-[#1E2D24] active:translate-y-1"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMasterRevealed(true);
                        setConfirmMasterOpen(false);
                      }}
                      className="comic-btn-sm flex items-center justify-center gap-1 rounded-xl bg-[#D63447] py-2 font-display text-sm font-bold text-[#FFFDF7] active:translate-y-1"
                    >
                      <EyeOpenSvg className="h-4 w-4" />
                      <span>Reveal All</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border-[2.5px] border-[#1E2D24] bg-[#FDF6E7] p-4 text-left animate-pop-in">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#1E2D24]/25 pb-2.5">
                <h3 className="font-display text-lg font-bold text-[#1E2D24]">
                  Master List
                </h3>
                <button
                  type="button"
                  onClick={() => setMasterRevealed(false)}
                  className="text-xs font-extrabold text-[#D63447] underline"
                >
                  Hide
                </button>
              </div>
              <p className="mt-1.5 text-[11px] font-extrabold text-[#1E2D24]/65">
                Draw started: {formatDrawTimestamp(session.createdAt)}
              </p>
              <ul className="mt-2 divide-y-2 divide-dashed divide-[#1E2D24]/15">
                {session.assignments.map((item, idx) => (
                  <li
                    key={`${item.giver}-${idx}`}
                    className="flex items-center justify-between gap-2 py-2 text-sm font-bold"
                  >
                    <span className="truncate">
                      <strong className="font-display text-base">{item.giver}</strong>
                      <span className="mx-1.5 text-[#1E2D24]/55">→</span>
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

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onOpenHistory}
              className="comic-btn-sm rounded-2xl bg-[#F7C948] py-3 font-display text-sm font-bold text-[#1E2D24] active:translate-y-1"
            >
              Past Draws
            </button>
            <button
              type="button"
              onClick={onStartNewDraw}
              className="comic-btn-sm rounded-2xl bg-[#1F6F4A] py-3 font-display text-sm font-bold text-[#FFFDF7] active:translate-y-1"
            >
              New Draw
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!currentTurn) return null;

  const turnNumber = session.currentTurnIndex + 1;
  const totalTurns = session.assignments.length;
  const nextTurn = session.assignments[session.currentTurnIndex + 1];

  return (
    <section className="space-y-4 animate-pop-in" aria-label="Prize Wheel Mode">
      {/* Turn Progress Header + Wheel Sound Toggle */}
      <div className="comic-card-sm flex items-center justify-between gap-2 rounded-2xl bg-[#FFFDF7] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="shrink-0 font-display text-sm font-bold text-[#1F6F4A]">
            Turn {turnNumber} of {totalTurns}
          </span>
          <div className="flex flex-wrap items-center gap-1" aria-hidden="true">
            {session.assignments.map((_, idx) => (
              <span
                key={idx}
                className={`h-2.5 w-2.5 rounded-full border-[1.5px] border-[#1E2D24] ${
                  idx < session.currentTurnIndex
                    ? 'bg-[#1F6F4A]'
                    : idx === session.currentTurnIndex
                      ? 'bg-[#F7C948]'
                      : 'bg-[#FDF6E7]'
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="comic-btn-sm flex h-8 shrink-0 items-center gap-1 rounded-xl bg-[#FDF6E7] px-2.5 text-xs font-extrabold text-[#1E2D24] active:translate-y-0.5"
          aria-label={muted ? 'Unmute wheel sounds' : 'Mute wheel sounds'}
          title={muted ? 'Unmute wheel sounds' : 'Mute wheel sounds'}
        >
          {muted ? <SoundOffSvg className="h-4 w-4" /> : <SoundOnSvg className="h-4 w-4" />}
          <span>{muted ? 'Muted' : 'SFX'}</span>
        </button>
      </div>

      {/* Stage 1 & 2: Final Gift Reveal (when 1 left) OR Interactive Prize Wheel */}
      {(stage === 'ready-to-spin' || stage === 'spinning') &&
        (remainingRecipients.length === 1 ? (
          <div className="comic-card relative overflow-hidden rounded-3xl bg-[#FFFDF7] p-6 text-center animate-pop-in">
            <div className="candy-stripe absolute inset-x-0 top-0 h-2.5 border-b-2 border-[#1E2D24]" />

            <div className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full border-[2.5px] border-[#1E2D24] bg-[#F7C948] px-4 py-1 shadow-[2px_2px_0px_#1E2D24]">
              <h2 className="truncate font-display text-xl font-bold leading-tight text-[#1E2D24]">
                {currentTurn.giver}&apos;s Turn
              </h2>
            </div>
            <p className="mt-3 text-xs font-extrabold uppercase tracking-wide text-[#1F6F4A]">
              Final gift left in the holiday hat!
            </p>

            <div className="mx-auto my-6 flex h-28 w-28 items-center justify-center rounded-3xl border-[3px] border-[#1E2D24] bg-[#FDECEF] shadow-[4px_4px_0px_#1E2D24]">
              <GiftBoxIllustration className="h-20 w-20 animate-wiggle" variant="cranberry" />
            </div>

            <button
              type="button"
              onClick={handleSpinEnd}
              className="comic-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D63447] px-6 py-4 font-display text-xl font-bold text-[#FFFDF7] active:translate-y-1"
            >
              <SparkleStarSvg className="h-6 w-6" />
              <span>Reveal Final Gift!</span>
            </button>
          </div>
        ) : (
          <div className="comic-card rounded-3xl bg-[#FFFDF7] p-4 text-center">
            <div className="inline-flex max-w-full items-center gap-1.5 rounded-full border-[2.5px] border-[#1E2D24] bg-[#F7C948] px-4 py-1 shadow-[2px_2px_0px_#1E2D24]">
              <h2 className="truncate font-display text-xl font-bold leading-tight text-[#1E2D24]">
                {currentTurn.giver}&apos;s Turn
              </h2>
            </div>
            <p className="mt-1.5 text-xs font-extrabold uppercase tracking-wide text-[#1F6F4A]">
              {stage === 'spinning' ? 'Good luck...' : 'Spin for your Secret Santa match!'}
            </p>

            <div className="my-2">
              <PrizeWheelCanvas
                candidates={remainingRecipients}
                targetReceiver={currentTurn.receiver}
                spinTrigger={spinTrigger}
                muted={muted}
                onSpinEnd={handleSpinEnd}
                onCanvasTap={handleTriggerSpin}
              />
            </div>

            <p className="mb-3 text-xs font-bold text-[#1E2D24]/65">
              {remainingRecipients.length} recipients left in the holiday hat
            </p>

            <button
              type="button"
              disabled={stage === 'spinning'}
              onClick={handleTriggerSpin}
              className="comic-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D63447] px-6 py-4 font-display text-xl font-bold text-[#FFFDF7] active:translate-y-1"
            >
              <SparkleStarSvg className="h-6 w-6" />
              <span>{stage === 'spinning' ? 'Spinning...' : 'SPIN THE WHEEL!'}</span>
            </button>
          </div>
        ))}

      {/* Stage 4: Celebratory Match Reveal */}
      {stage === 'revealed' && (
        <div className="comic-card relative overflow-hidden rounded-3xl bg-[#FFFDF7] p-6 text-center animate-pop-in">
          <div className="candy-stripe absolute inset-x-0 top-0 h-2.5 border-b-2 border-[#1E2D24]" />

          <div className="mx-auto mt-2 flex h-24 w-24 items-center justify-center rounded-3xl border-[3px] border-[#1E2D24] bg-[#F7C948] shadow-[4px_4px_0px_#1E2D24]">
            <GiftBoxIllustration className="h-18 w-18 animate-wiggle" variant="cranberry" />
          </div>

          <div className="mt-4 flex flex-col items-center gap-1.5">
            <span className="inline-block max-w-full truncate rounded-full border-[2.5px] border-[#1E2D24] bg-[#F7C948] px-4 py-0.5 font-display text-xl font-bold text-[#1E2D24] shadow-[2px_2px_0px_#1E2D24]">
              {currentTurn.giver}
            </span>
            <p className="font-display text-lg font-bold text-[#1F6F4A]">
              you are Secret Santa for:
            </p>
          </div>

          <div className="mt-3 rounded-2xl border-[3px] border-[#1E2D24] bg-[#FDECEF] px-4 py-4 shadow-[3px_3px_0px_#1E2D24]">
            <p className="font-display text-3xl font-bold text-[#D63447]">
              {currentTurn.receiver}
            </p>
          </div>

          {currentTurn.revealedAt && (
            <p className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-[#1E2D24]/60">
              <ClockStampSvg className="h-3.5 w-3.5" />
              <span>Spun at {formatSpinTime(currentTurn.revealedAt)}</span>
            </p>
          )}

          <p className="mt-2 text-xs font-bold text-[#1E2D24]/70">
            Memorize this name, then hide it before passing the phone!
          </p>

          <button
            type="button"
            onClick={handleNextPlayer}
            className="comic-btn mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1F6F4A] px-6 py-4 font-display text-lg font-bold text-[#FFFDF7] active:translate-y-1"
          >
            <span>
              {nextTurn ? `Hide & Pass to ${nextTurn.giver}` : 'Hide & Finish Draw'}
            </span>
            <ArrowRightSvg className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
};
