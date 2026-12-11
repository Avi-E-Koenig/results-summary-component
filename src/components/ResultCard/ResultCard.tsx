import { averageScore, MAX_SCORE, type CategoryResult } from '../../results';
import ResultPanel from '../ResultPanel/ResultPanel';
import SummaryPanel from '../SummaryPanel/SummaryPanel';
import './ResultCard.css';

interface ResultCardProps {
  results: readonly CategoryResult[];
}

/** The whole component: overall score on the left (top on mobile), category summary beside it. */
function ResultCard({ results }: ResultCardProps) {
  return (
    <article className="result-card">
      <h1 className="visually-hidden">Results summary</h1>
      <ResultPanel score={averageScore(results)} maxScore={MAX_SCORE} />
      <SummaryPanel results={results} maxScore={MAX_SCORE} />
    </article>
  );
}

export default ResultCard;
