/**
 * Uniform random derangement generator for Secret Santa gift exchanges.
 * Guarantees:
 * 1. Every participant gives exactly one gift and receives exactly one gift.
 * 2. Nobody ever draws themselves (giver !== receiver for every index).
 * 3. No dead-end final pick is possible because the full bijection is pre-validated.
 */
export function generateDerangement(
  participants: string[],
): Array<{ giver: string; receiver: string }> {
  const n = participants.length;
  if (n < 2) {
    throw new Error('At least 2 participants are required for a derangement.');
  }

  const indices = Array.from({ length: n }, (_, i) => i);

  // Uniform rejection sampling via Fisher-Yates (expected ~2.72 tries for any n >= 3)
  for (let attempt = 0; attempt < 64; attempt++) {
    const shuffled = [...indices];
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    let valid = true;
    for (let i = 0; i < n; i++) {
      if (shuffled[i] === i) {
        valid = false;
        break;
      }
    }

    if (valid) {
      return participants.map((giver, i) => ({
        giver,
        receiver: participants[shuffled[i]],
      }));
    }
  }

  // Deterministic guaranteed-derangement fallback: Sattolo's single-cycle shuffle
  const cycle = [...indices];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * i); // strictly < i
    [cycle[i], cycle[j]] = [cycle[j], cycle[i]];
  }

  return participants.map((giver, i) => ({
    giver,
    receiver: participants[cycle[i]],
  }));
}

/**
 * Parses a single name or a pasted comma / newline / semicolon-separated list.
 */
export function parseParticipantInput(raw: string): string[] {
  return raw
    .split(/[\n,;]+/)
    .map((entry) => entry.replace(/\s+/g, ' ').trim())
    .filter((entry) => entry.length > 0);
}

export const SAMPLE_PARTICIPANTS = [
  'Player 1',
  'Player 2',
  'Player 3',
  'Player 4',
  'Player 5',
  'Player 6',
  'Player 7',
  'Player 8',
];
