import React, { useCallback, useEffect, useState } from 'react';
import type { AppPhase, DrawSession, GameMode } from './types';
import { generateDerangement } from './lib/derangement';
import {
  createSessionId,
  loadActiveSession,
  loadHistory,
  loadParticipants,
  saveActiveSession,
  saveHistory,
  saveParticipants,
  upsertHistorySession,
} from './lib/storage';
import {
  HistoryBookSvg,
  MiniWheelIllustration,
  SoundOffSvg,
  SoundOnSvg,
} from './components/CartoonIcons';
import { ConfettiBurst } from './components/ConfettiBurst';
import { HistoryDrawer } from './components/HistoryDrawer';
import { InstallPromptBanner } from './components/InstallPromptBanner';
import { ModeSelector } from './components/ModeSelector';
import { ParticipantSetup } from './components/ParticipantSetup';
import { PrizeWheelMode } from './components/PrizeWheelMode';
import { SimpleMode } from './components/SimpleMode';

export const App: React.FC = () => {
  const [participants, setParticipants] = useState<string[]>(() => loadParticipants());
  const [activeSession, setActiveSession] = useState<DrawSession | null>(() => loadActiveSession());
  const [history, setHistory] = useState<DrawSession[]>(() => loadHistory());
  const [phase, setPhase] = useState<AppPhase>(() => {
    const saved = loadActiveSession();
    if (saved && saved.status === 'in_progress' && saved.mode === 'wheel') {
      return 'wheel';
    }
    return 'setup';
  });
  const [historyOpen, setHistoryOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  // Scroll to top when changing game phase
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [phase]);

  // Persist participants
  useEffect(() => {
    saveParticipants(participants);
  }, [participants]);

  // Persist active session
  useEffect(() => {
    saveActiveSession(activeSession);
  }, [activeSession]);

  const triggerCelebration = useCallback(() => {
    setConfettiTrigger((n) => n + 1);
  }, []);

  const createNewSession = useCallback(
    (mode: GameMode): DrawSession => {
      const now = new Date().toISOString();
      const pairs = generateDerangement(participants);
      const assignments = pairs.map((p) => ({
        giver: p.giver,
        receiver: p.receiver,
        revealedAt: mode === 'simple' ? now : null,
      }));

      return {
        id: createSessionId(),
        mode,
        participants: [...participants],
        assignments,
        currentTurnIndex: 0,
        status: mode === 'simple' ? 'completed' : 'in_progress',
        createdAt: now,
        updatedAt: now,
        completedAt: mode === 'simple' ? now : null,
      };
    },
    [participants],
  );

  const handleSelectMode = (mode: GameMode) => {
    if (mode === 'simple') {
      // Clear any previous wheel session so user sees the chunky "Assign All Gifts" button
      setActiveSession(null);
      setPhase('simple');
    } else {
      const wheelSession = createNewSession('wheel');
      setActiveSession(wheelSession);
      setPhase('wheel');
    }
  };

  // Simple Mode handlers
  const handleSimpleAssignAll = () => {
    const session = createNewSession('simple');
    setActiveSession(session);
    setHistory((prev) => upsertHistorySession(prev, session));
    triggerCelebration();
  };

  const handleSimpleReshuffle = () => {
    const session = createNewSession('simple');
    setActiveSession(session);
    setHistory((prev) => upsertHistorySession(prev, session));
    triggerCelebration();
  };

  const handleSimpleCardRevealed = (index: number) => {
    if (!activeSession || activeSession.mode !== 'simple') return;
    const now = new Date().toISOString();
    const nextAssignments = activeSession.assignments.map((a, i) =>
      i === index ? { ...a, revealedAt: now } : a,
    );
    const updated: DrawSession = {
      ...activeSession,
      assignments: nextAssignments,
      updatedAt: now,
    };
    setActiveSession(updated);
    setHistory((h) => upsertHistorySession(h, updated));
  };

  // Prize Wheel Mode handlers
  const handleWheelSpinRevealed = useCallback((turnIndex: number) => {
    setActiveSession((prev) => {
      if (!prev || prev.mode !== 'wheel') return prev;
      const now = new Date().toISOString();
      const nextAssignments = prev.assignments.map((a, i) =>
        i === turnIndex ? { ...a, revealedAt: now } : a,
      );
      return {
        ...prev,
        assignments: nextAssignments,
        updatedAt: now,
      };
    });
  }, []);

  const handleWheelAdvanceTurn = () => {
    if (!activeSession || activeSession.mode !== 'wheel') return;
    const now = new Date().toISOString();
    const nextIndex = activeSession.currentTurnIndex + 1;
    const isFinished = nextIndex >= activeSession.assignments.length;
    const updated: DrawSession = {
      ...activeSession,
      currentTurnIndex: isFinished ? activeSession.currentTurnIndex : nextIndex,
      status: isFinished ? 'completed' : 'in_progress',
      updatedAt: now,
      completedAt: isFinished ? now : null,
    };
    setActiveSession(updated);
    if (isFinished) {
      setHistory((h) => upsertHistorySession(h, updated));
    }
  };

  const handleStartNewDraw = () => {
    setActiveSession(null);
    setPhase('setup');
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveHistory(next);
      return next;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    saveHistory([]);
  };

  return (
    <div className="paper-bg flex min-h-[100dvh] flex-col text-[#1E2D24]">
      <ConfettiBurst trigger={confettiTrigger} />

      {/* Festive Top Game-Show Header */}
      <header className="sticky top-0 z-30 border-b-[3px] border-[#1E2D24] bg-[#D63447] text-[#FFFDF7] shadow-[0px_4px_0px_#1E2D24]">
        <div className="mx-auto flex w-full max-w-md items-center justify-between gap-2 px-4 py-3">
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="flex items-center gap-2.5 text-left active:translate-y-0.5"
            aria-label="Go to Santa Spin home"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#1E2D24] bg-[#FDF6E7] shadow-[2px_2px_0px_#1E2D24]">
              <MiniWheelIllustration className="h-8 w-8" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold leading-none tracking-tight text-[#FFFDF7]">
                Santa Spin
              </h1>
              <p className="mt-0.5 whitespace-nowrap text-[11px] font-extrabold text-[#F7C948]">
                Secret Santa
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="comic-btn-sm flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF6E7] text-[#1E2D24] active:translate-y-0.5"
              aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
              title={muted ? 'Unmute sounds' : 'Mute sounds'}
            >
              {muted ? <SoundOffSvg className="h-5 w-5" /> : <SoundOnSvg className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={() => setHistoryOpen(true)}
              className="comic-btn-sm relative flex h-10 items-center gap-1.5 rounded-xl bg-[#F7C948] px-3 font-display text-sm font-bold text-[#1E2D24] active:translate-y-0.5"
              aria-label={`Open Past Draws history (${history.length})`}
            >
              <HistoryBookSvg className="h-4 w-4" />
              <span>History</span>
              {history.length > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full border-2 border-[#1E2D24] bg-[#FFFDF7] px-1 text-[10px] font-extrabold text-[#D63447]">
                  {history.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Mobile-First Game Board */}
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-5 pb-8">
        <InstallPromptBanner />

        {phase === 'setup' && (
          <ParticipantSetup
            participants={participants}
            onChangeParticipants={setParticipants}
            onContinue={() => setPhase('mode-select')}
          />
        )}

        {phase === 'mode-select' && (
          <ModeSelector
            participantCount={participants.length}
            onSelectMode={handleSelectMode}
            onBackToSetup={() => setPhase('setup')}
          />
        )}

        {phase === 'simple' && (
          <SimpleMode
            participants={participants}
            session={activeSession}
            onAssignAll={handleSimpleAssignAll}
            onReshuffle={handleSimpleReshuffle}
            onMarkCardRevealed={handleSimpleCardRevealed}
            onBackToModes={() => setPhase('mode-select')}
            onEditPlayers={() => setPhase('setup')}
          />
        )}

        {phase === 'wheel' && activeSession && activeSession.mode === 'wheel' && (
          <PrizeWheelMode
            session={activeSession}
            muted={muted}
            onSpinRevealed={handleWheelSpinRevealed}
            onAdvanceTurn={handleWheelAdvanceTurn}
            onStartNewDraw={handleStartNewDraw}
            onOpenHistory={() => setHistoryOpen(true)}
            onCelebration={triggerCelebration}
          />
        )}
      </main>

      {/* Subtle Offline-Ready Footer */}
      <footer className="mx-auto w-full max-w-md px-4 pb-6 text-center text-xs font-bold text-[#1E2D24]/55">
        Saved locally on your device • Works 100% offline
      </footer>

      <HistoryDrawer
        open={historyOpen}
        history={history}
        onClose={() => setHistoryOpen(false)}
        onDeleteSession={handleDeleteHistoryItem}
        onClearHistory={handleClearHistory}
      />
    </div>
  );
};

export default App;
