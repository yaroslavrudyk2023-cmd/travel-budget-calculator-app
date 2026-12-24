import { formatMoney } from './storage';

interface BudgetSummaryProps {
  tripName: string;
  budget: number;
  totalExpenses: number;
  balance: number;
  usedPercent: number;
}

function BudgetSummary({
  tripName,
  budget,
  totalExpenses,
  balance,
  usedPercent,
}: BudgetSummaryProps) {
  const isOverBudget = balance < 0;
  const indicatorWidth = Math.min(100, Math.max(0, usedPercent));

  return (
    <section className="panel budget-summary">
      <h2 className="panel__title">Підсумок бюджету</h2>

      {tripName && <p className="budget-summary__trip">«{tripName}»</p>}

      <div className="budget-summary__grid">
        <div className="budget-summary__item">
          <span className="budget-summary__label">Бюджет</span>
          <span className="budget-summary__value">{formatMoney(budget)}</span>
        </div>
        <div className="budget-summary__item">
          <span className="budget-summary__label">Витрати</span>
          <span className="budget-summary__value">{formatMoney(totalExpenses)}</span>
        </div>
        <div className="budget-summary__item">
          <span className="budget-summary__label">
            {isOverBudget ? 'Перевищення' : 'Залишок'}
          </span>
          <span
            className={`budget-summary__value ${
              isOverBudget ? 'budget-summary__value--over' : 'budget-summary__value--ok'
            }`}
          >
            {formatMoney(balance)}
          </span>
        </div>
      </div>

      {isOverBudget && (
        <p className="budget-summary__warning">
          Витрати перевищують бюджет на {formatMoney(balance)}!
        </p>
      )}

      <div
        className={`budget-indicator ${
          isOverBudget ? 'budget-indicator--over' : ''
        }`}
        role="progressbar"
        aria-valuenow={Math.round(usedPercent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Використання бюджету"
      >
        <div
          className="budget-indicator__fill"
          style={{ width: `${indicatorWidth}%` }}
        />
      </div>
      <p className="budget-indicator__text">
        Використано {Math.round(usedPercent)}% бюджету
        {usedPercent > 100 && ' (понад 100%)'}
      </p>
    </section>
  );
}

export default BudgetSummary;
