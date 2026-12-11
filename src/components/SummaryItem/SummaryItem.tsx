import type { CategoryResult } from '../../results';
import './SummaryItem.css';

interface SummaryItemProps extends CategoryResult {
  maxScore: number;
}

/** One category row. Its colour comes from a modifier named after the category. */
function SummaryItem({ category, score, icon, maxScore }: SummaryItemProps) {
  const modifier = category.toLowerCase();

  return (
    <li className={`summary-item summary-item--${modifier}`}>
      <span className="summary-item__label">
        <img className="summary-item__icon" src={icon} alt="" width="20" height="20" />
        {category}
      </span>
      <span className="summary-item__score">
        {score}
        <span className="summary-item__max" aria-hidden="true">
          / {maxScore}
        </span>
        <span className="visually-hidden">out of {maxScore}</span>
      </span>
    </li>
  );
}

export default SummaryItem;
