import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import data from '../../data.json';
import ResultCard from './ResultCard';

describe('ResultCard', () => {
  it('shows the rounded average as the overall score', () => {
    render(<ResultCard results={data} />);
    const result = screen.getByRole('region', { name: 'Your Result' });
    expect(within(result).getByText('76')).toBeInTheDocument();
  });

  it('renders one summary row per category from data.json', () => {
    render(<ResultCard results={data} />);
    const rows = within(screen.getByRole('region', { name: 'Summary' })).getAllByRole('listitem');
    expect(rows.map((row) => row.textContent)).toEqual([
      'Reaction80/ 100out of 100',
      'Memory92/ 100out of 100',
      'Verbal61/ 100out of 100',
      'Visual72/ 100out of 100',
    ]);
  });

  it('gives each row the colour modifier of its category', () => {
    render(<ResultCard results={data} />);
    expect(screen.getByText('Memory').closest('li')).toHaveClass('summary-item--memory');
  });

  it('has one h1 and a Continue button', () => {
    render(<ResultCard results={data} />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Results summary');
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveAttribute('type', 'button');
  });
});
