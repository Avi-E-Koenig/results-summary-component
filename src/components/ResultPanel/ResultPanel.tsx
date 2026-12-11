import { useId } from 'react';
import './ResultPanel.css';

interface ResultPanelProps {
  score: number;
  maxScore: number;
}

/** Violet panel: the overall score in a circle, plus the rating copy from the design. */
function ResultPanel({ score, maxScore }: ResultPanelProps) {
  const headingId = useId();

  return (
    <section className="result-panel" aria-labelledby={headingId}>
      <h2 className="result-panel__heading" id={headingId}>
        Your Result
      </h2>
      <p className="result-panel__score">
        <span className="result-panel__value">{score}</span>
        <span className="result-panel__max">of {maxScore}</span>
      </p>
      <div className="result-panel__feedback">
        <p className="result-panel__rating">Great</p>
        <p className="result-panel__text">
          You scored higher than 65% of the people who have taken these tests.
        </p>
      </div>
    </section>
  );
}

export default ResultPanel;
