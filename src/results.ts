/** One test category from data.json. */
export interface CategoryResult {
  category: string;
  score: number;
  icon: string;
}

export const MAX_SCORE = 100;

/** The headline score: the mean of all category scores, rounded to a whole number. */
export function averageScore(results: readonly CategoryResult[]): number {
  if (results.length === 0) return 0;
  const total = results.reduce((sum, { score }) => sum + score, 0);
  return Math.round(total / results.length);
}
