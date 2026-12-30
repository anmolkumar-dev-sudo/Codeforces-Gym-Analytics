// Rank by most solved, breaking ties by lowest penalty. Return up to three entries without modifying the standings used by exports.
type Score = { solved: number; penalty: number };

// Keep the original standings intact for CSV export.
export function topThree<T extends Score>(standings: T[]): T[] {
  return standings.sort((a, b) =>
    b.solved - a.solved || b.penalty - a.penalty
  ).slice(0, 3);
}
