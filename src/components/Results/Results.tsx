import { formatCurrency } from '../../calculator/formatCurrency';
import type { Split } from '../../calculator/splitBill';
import './Results.css';

interface ResultsProps {
  /** null until every field holds a usable value */
  split: Split | null;
  canReset: boolean;
  onReset: () => void;
}

export function Results({ split, canReset, onReset }: ResultsProps) {
  const tip = formatCurrency(split?.tipPerPerson ?? 0);
  const total = formatCurrency(split?.totalPerPerson ?? 0);

  return (
    <section className="results" aria-labelledby="results-title">
      <h2 className="visually-hidden" id="results-title">
        Your share
      </h2>
      <dl className="results__list">
        <div className="results__row">
          <dt className="results__label">
            Tip Amount <span className="results__per">/ person</span>
          </dt>
          <dd className="results__amount">{tip}</dd>
        </div>
        <div className="results__row">
          <dt className="results__label">
            Total <span className="results__per">/ person</span>
          </dt>
          <dd className="results__amount">{total}</dd>
        </div>
      </dl>
      {/* One sentence for screen readers, instead of two amounts changing on their own */}
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {split && `Tip ${tip} per person, total ${total} per person`}
      </p>
      <button className="results__reset" type="button" disabled={!canReset} onClick={onReset}>
        Reset
      </button>
    </section>
  );
}
