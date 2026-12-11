import { useId } from 'react';
import type { CategoryResult } from '../../results';
import SummaryItem from '../SummaryItem/SummaryItem';
import './SummaryPanel.css';

interface SummaryPanelProps {
  results: readonly CategoryResult[];
  maxScore: number;
}

/** White panel: one row per category, then the Continue button. */
function SummaryPanel({ results, maxScore }: SummaryPanelProps) {
  const headingId = useId();

  return (
    <section className="summary-panel" aria-labelledby={headingId}>
      <h2 className="summary-panel__heading" id={headingId}>
        Summary
      </h2>
      <ul className="summary-panel__list">
        {results.map((result) => (
          <SummaryItem key={result.category} {...result} maxScore={maxScore} />
        ))}
      </ul>
      <button className="summary-panel__button" type="button">
        Continue
      </button>
    </section>
  );
}

export default SummaryPanel;
