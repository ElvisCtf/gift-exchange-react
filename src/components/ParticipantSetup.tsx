import React, { useState } from 'react';
import { parseParticipantInput, SAMPLE_PARTICIPANTS } from '../lib/derangement';
import {
  ArrowRightSvg,
  CheckSvg,
  GiftBoxIllustration,
  HollyBadgeSvg,
  PencilSvg,
  PlusSvg,
  TrashSvg,
} from './CartoonIcons';

interface ParticipantSetupProps {
  participants: string[];
  onChangeParticipants: (next: string[]) => void;
  onContinue: () => void;
}

export const ParticipantSetup: React.FC<ParticipantSetupProps> = ({
  participants,
  onChangeParticipants,
  onContinue,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState('');

  const addNames = (raw: string) => {
    const parsed = parseParticipantInput(raw);
    if (parsed.length === 0) return;

    const existingLower = new Set(participants.map((p) => p.toLowerCase()));
    const added: string[] = [];
    const skipped: string[] = [];

    for (const name of parsed) {
      const key = name.toLowerCase();
      if (existingLower.has(key)) {
        skipped.push(name);
      } else {
        existingLower.add(key);
        added.push(name);
      }
    }

    if (added.length > 0) {
      onChangeParticipants([...participants, ...added]);
    }

    if (skipped.length > 0) {
      setFeedback(
        skipped.length === 1
          ? `"${skipped[0]}" is already on a gift tag.`
          : `Skipped ${skipped.length} duplicate names.`,
      );
    } else {
      setFeedback(null);
    }
  };

  const handleSubmitSingle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    addNames(inputValue);
    setInputValue('');
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData('text');
    if (/[\n,;]/.test(text)) {
      e.preventDefault();
      addNames(text);
      setInputValue('');
    }
  };

  const handleBulkAdd = () => {
    if (!bulkText.trim()) return;
    addNames(bulkText);
    setBulkText('');
    setBulkOpen(false);
  };

  const handleRemove = (index: number) => {
    const next = participants.filter((_, i) => i !== index);
    onChangeParticipants(next);
    if (editingIndex === index) {
      setEditingIndex(null);
      setEditDraft('');
    }
    setFeedback(null);
  };

  const startEdit = (index: number) => {
    setEditingIndex(index);
    setEditDraft(participants[index]);
    setFeedback(null);
  };

  const commitEdit = (index: number) => {
    const trimmed = editDraft.replace(/\s+/g, ' ').trim();
    if (!trimmed) {
      setEditingIndex(null);
      return;
    }
    const isDuplicate = participants.some(
      (p, i) => i !== index && p.toLowerCase() === trimmed.toLowerCase(),
    );
    if (isDuplicate) {
      setFeedback(`"${trimmed}" is already on the list.`);
      return;
    }
    const next = [...participants];
    next[index] = trimmed;
    onChangeParticipants(next);
    setEditingIndex(null);
    setEditDraft('');
    setFeedback(null);
  };

  const handleFillSample = () => {
    onChangeParticipants([...SAMPLE_PARTICIPANTS]);
    setFeedback(null);
    setEditingIndex(null);
  };

  const handleClearAll = () => {
    onChangeParticipants([]);
    setFeedback(null);
    setEditingIndex(null);
  };

  const isReady = participants.length >= 3;

  return (
    <section className="space-y-4 animate-pop-in" aria-label="Participant Setup">
      {/* Playful Board-Game Hero Card */}
      <div className="comic-card relative overflow-hidden rounded-3xl bg-[#FFFDF7] p-5">
        <div className="candy-stripe absolute inset-x-0 top-0 h-2.5 border-b-2 border-[#1E2D24]" />

        <div className="mt-2 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-1.5">
              <HollyBadgeSvg className="h-5 w-7" />
              <span className="font-display text-sm font-bold text-[#1F6F4A]">
                Gift Tag Roster
              </span>
            </div>
            <h2 className="mt-0.5 font-display text-2xl font-bold leading-tight text-[#1E2D24]">
              Who&apos;s Playing?
            </h2>
            <p className="mt-1 text-sm font-semibold text-[#1E2D24]/75">
              Add at least 3 names — type one by one or paste a list.
            </p>
          </div>
          <GiftBoxIllustration className="h-16 w-16 shrink-0 animate-wiggle" variant="cranberry" />
        </div>

        {/* Single Name / Paste Input */}
        <form onSubmit={handleSubmitSingle} className="mt-4 flex gap-2">
          <label htmlFor="participant-name-input" className="sr-only">
            Add participant name
          </label>
          <input
            id="participant-name-input"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onPaste={handlePaste}
            placeholder="Add a name or paste list..."
            autoComplete="off"
            className="comic-input min-w-0 flex-1 rounded-2xl px-4 py-3 text-base font-bold text-[#1E2D24] placeholder:text-[#1E2D24]/40"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="comic-btn flex shrink-0 items-center justify-center gap-1 rounded-2xl bg-[#1F6F4A] px-4 py-3 font-display text-base font-bold text-[#FFFDF7] active:translate-y-1"
            aria-label="Add player"
          >
            <PlusSvg className="h-5 w-5" />
            <span>Add</span>
          </button>
        </form>

        {/* Quick Actions Row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setBulkOpen((v) => !v)}
              className="comic-btn-sm rounded-xl bg-[#FDF6E7] px-3 py-1.5 text-xs font-extrabold text-[#1E2D24] active:translate-y-1"
            >
              {bulkOpen ? 'Close Paste Box' : 'Paste Multiple'}
            </button>
            <button
              type="button"
              onClick={handleFillSample}
              className="comic-btn-sm rounded-xl bg-[#F7C948] px-3 py-1.5 text-xs font-extrabold text-[#1E2D24] active:translate-y-1"
            >
              Sample 8 Players
            </button>
          </div>

          {participants.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs font-extrabold text-[#D63447] underline decoration-2 underline-offset-2 hover:text-[#B52335]"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Optional Bulk Paste Area */}
        {bulkOpen && (
          <div className="mt-3 space-y-2 rounded-2xl border-2 border-dashed border-[#1E2D24] bg-[#FDF6E7] p-3">
            <label
              htmlFor="bulk-names-textarea"
              className="block text-xs font-extrabold text-[#1E2D24]"
            >
              Paste comma or newline-separated names:
            </label>
            <textarea
              id="bulk-names-textarea"
              rows={3}
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              placeholder={'Alice, Bob, Charlie\nDiana, Ethan'}
              className="comic-input w-full rounded-xl p-2.5 text-sm font-bold text-[#1E2D24]"
            />
            <button
              type="button"
              onClick={handleBulkAdd}
              disabled={!bulkText.trim()}
              className="comic-btn-sm w-full rounded-xl bg-[#1F6F4A] py-2 font-display text-sm font-bold text-[#FFFDF7] active:translate-y-1"
            >
              Add All Pasted Names
            </button>
          </div>
        )}

        {feedback && (
          <p
            role="status"
            className="mt-3 rounded-xl border-2 border-[#1E2D24] bg-[#F7C948]/40 px-3 py-1.5 text-xs font-extrabold text-[#1E2D24]"
          >
            {feedback}
          </p>
        )}
      </div>

      {/* Gift Tag Chips Board */}
      <div className="comic-card rounded-3xl bg-[#FFFDF7] p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#1E2D24]">Gift Tags</h3>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E2D24] px-3 py-1 font-display text-sm font-bold shadow-[2px_2px_0px_#1E2D24] ${
              isReady ? 'bg-[#1F6F4A] text-[#FFFDF7]' : 'bg-[#F7C948] text-[#1E2D24]'
            }`}
          >
            {participants.length} {participants.length === 1 ? 'Player' : 'Players'} In
          </span>
        </div>

        {participants.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-[#1E2D24]/35 bg-[#FDF6E7] px-4 py-7 text-center">
            <p className="font-display text-base font-bold text-[#1E2D24]/75">
              No gift tags on the board yet!
            </p>
            <p className="mt-1 text-xs font-bold text-[#1E2D24]/60">
              Add names above or tap &ldquo;Sample 8 Players&rdquo; to try it out.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-2">
            {participants.map((name, idx) => {
              const isEditing = editingIndex === idx;
              const tagColors = [
                'bg-[#FDF6E7]',
                'bg-[#FFF4D2]',
                'bg-[#FDECEF]',
                'bg-[#EAF7EF]',
              ];
              const bgClass = tagColors[idx % tagColors.length];

              return (
                <li
                  key={`${name}-${idx}`}
                  className={`comic-card-sm flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 transition-transform active:translate-y-0.5 ${bgClass}`}
                >
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    {/* Paper-cut gift tag brass eyelet */}
                    <span
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#1E2D24] bg-[#F7C948] font-display text-xs font-bold text-[#1E2D24]"
                      aria-hidden="true"
                    >
                      {idx + 1}
                    </span>

                    {isEditing ? (
                      <input
                        type="text"
                        value={editDraft}
                        onChange={(e) => setEditDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') commitEdit(idx);
                          if (e.key === 'Escape') setEditingIndex(null);
                        }}
                        autoFocus
                        aria-label={`Edit ${name}`}
                        className="w-full min-w-0 rounded-lg border-2 border-[#1E2D24] bg-[#FFFDF7] px-2 py-1 text-sm font-bold text-[#1E2D24] focus:outline-none"
                      />
                    ) : (
                      <span className="truncate font-display text-base font-semibold text-[#1E2D24]">
                        {name}
                      </span>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {isEditing ? (
                      <button
                        type="button"
                        onClick={() => commitEdit(idx)}
                        className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1E2D24] bg-[#1F6F4A] text-[#FFFDF7] active:translate-y-0.5"
                        aria-label="Save name"
                      >
                        <CheckSvg className="h-4 w-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEdit(idx)}
                        className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1E2D24] bg-[#FFFDF7] text-[#1E2D24] hover:bg-[#F7C948] active:translate-y-0.5"
                        aria-label={`Edit ${name}`}
                      >
                        <PencilSvg className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRemove(idx)}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border-2 border-[#1E2D24] bg-[#FFFDF7] text-[#D63447] hover:bg-[#D63447] hover:text-[#FFFDF7] active:translate-y-0.5"
                      aria-label={`Remove ${name}`}
                    >
                      <TrashSvg className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Primary CTA */}
      <div className="pt-1">
        <button
          type="button"
          disabled={!isReady}
          onClick={onContinue}
          className="comic-btn flex w-full items-center justify-center gap-2 rounded-2xl bg-[#D63447] px-6 py-4 font-display text-xl font-bold text-[#FFFDF7] active:translate-y-1"
        >
          <span>{isReady ? 'Choose Game Mode' : `Add ${3 - participants.length} More to Start`}</span>
          {isReady && <ArrowRightSvg className="h-6 w-6" />}
        </button>
      </div>
    </section>
  );
};
