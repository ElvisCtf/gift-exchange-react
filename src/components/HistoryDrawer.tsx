import React, { useEffect, useState } from 'react';
import type { DrawSession } from '../types';
import { formatDrawTimestamp, formatSpinTime } from '../lib/formatDate';
import { ClockStampSvg, EyeOpenSvg, HistoryBookSvg, TrashSvg } from './CartoonIcons';

interface HistoryDrawerProps {
  open: boolean;
  history: DrawSession[];
  onClose: () => void;
  onDeleteSession: (id: string) => void;
  onClearHistory: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  open,
  history,
  onClose,
  onDeleteSession,
  onClearHistory,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#1E2D24]/60 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Past Draws History"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="comic-card flex max-h-[86dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl bg-[#FDF6E7] sm:rounded-3xl animate-pop-in"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b-[3px] border-[#1E2D24] bg-[#F7C948] px-5 py-4">
          <div className="flex items-center gap-2">
            <HistoryBookSvg className="h-6 w-6" />
            <h2 className="font-display text-xl font-bold text-[#1E2D24]">
              Past Draws
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="comic-btn-sm rounded-xl bg-[#FFFDF7] px-3 py-1 font-display text-sm font-bold text-[#1E2D24] active:translate-y-0.5"
          >
            Close
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {history.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-[#1E2D24]/35 bg-[#FFFDF7] px-4 py-10 text-center">
              <p className="font-display text-base font-bold text-[#1E2D24]/75">
                No past draws yet!
              </p>
              <p className="mt-1 text-xs font-bold text-[#1E2D24]/60">
                Completed Simple Mode &amp; Prize Wheel draws are automatically timestamped and archived here.
              </p>
            </div>
          ) : (
            history.map((entry) => {
              const isExpanded = expandedId === entry.id;
              return (
                <article
                  key={entry.id}
                  className="comic-card-sm overflow-hidden rounded-2xl bg-[#FFFDF7]"
                >
                  <div className="p-3.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-lg border-2 border-[#1E2D24] px-2 py-0.5 font-display text-[11px] font-bold ${
                              entry.mode === 'wheel'
                                ? 'bg-[#D63447] text-[#FFFDF7]'
                                : 'bg-[#1F6F4A] text-[#FFFDF7]'
                            }`}
                          >
                            {entry.mode === 'wheel' ? 'Prize Wheel' : 'Simple Mode'}
                          </span>
                          <span className="rounded-lg border-2 border-[#1E2D24] bg-[#FDF6E7] px-2 py-0.5 font-display text-[11px] font-bold text-[#1E2D24]">
                            {entry.participants.length} Players
                          </span>
                        </div>

                        <p className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#1E2D24]/75">
                          <ClockStampSvg className="h-3.5 w-3.5 shrink-0" />
                          <span>{formatDrawTimestamp(entry.createdAt)}</span>
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteSession(entry.id)}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 border-[#1E2D24] bg-[#FDF6E7] text-[#D63447] hover:bg-[#D63447] hover:text-[#FFFDF7]"
                        aria-label="Delete draw from history"
                      >
                        <TrashSvg className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                      className="comic-btn-sm mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FDF6E7] py-2 text-xs font-extrabold text-[#1E2D24] active:translate-y-0.5"
                    >
                      <EyeOpenSvg className="h-4 w-4" />
                      <span>{isExpanded ? 'Hide Master List' : 'View Master List'}</span>
                    </button>

                    {isExpanded && (
                      <ul className="mt-3 divide-y-2 divide-dashed divide-[#1E2D24]/15 rounded-xl border-2 border-[#1E2D24] bg-[#FDF6E7] px-3 py-1.5">
                        {entry.assignments.map((a, idx) => (
                          <li
                            key={`${a.giver}-${idx}`}
                            className="flex items-center justify-between gap-2 py-2 text-xs font-bold"
                          >
                            <span className="truncate">
                              <strong className="font-display text-sm">{a.giver}</strong>
                              <span className="mx-1 text-[#1E2D24]/55">→</span>
                              <strong className="font-display text-sm text-[#D63447]">
                                {a.receiver}
                              </strong>
                            </span>
                            <span className="shrink-0 text-[10px] font-bold text-[#1E2D24]/55">
                              {formatSpinTime(a.revealedAt)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="flex justify-end border-t-2 border-[#1E2D24] bg-[#FFFDF7] px-4 py-3">
            <button
              type="button"
              onClick={onClearHistory}
              className="comic-btn-sm inline-flex items-center gap-1.5 rounded-xl bg-[#FDECEF] px-3 py-1.5 text-xs font-extrabold text-[#D63447] active:translate-y-0.5"
            >
              <TrashSvg className="h-3.5 w-3.5" />
              <span>Clear All History</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
