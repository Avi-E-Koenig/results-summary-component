import { describe, expect, it } from 'vitest';
import data from './data.json';
import { averageScore } from './results';

describe('averageScore', () => {
  it('rounds the mean of the data.json scores to the design headline (76)', () => {
    expect(averageScore(data)).toBe(76);
  });

  it('rounds halves up', () => {
    expect(
      averageScore([
        { category: 'A', score: 70, icon: '' },
        { category: 'B', score: 71, icon: '' },
      ]),
    ).toBe(71);
  });

  it('returns 0 for an empty list instead of NaN', () => {
    expect(averageScore([])).toBe(0);
  });
});
