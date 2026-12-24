import type { Category, Expense } from './types';
import { CATEGORIES } from './types';
import { formatMoney } from './storage';

interface ExpenseListProps {
  expenses: Expense[];
  filter: Category | 'all';
  onFilterChange: (filter: Category | 'all') => void;
  onDeleteExpense: (id: number) => void;
}

function ExpenseList({
  expenses,
  filter,
  onFilterChange,
  onDeleteExpense,
}: ExpenseListProps) {
  const filtered = expenses.filter(
    (expense) => filter === 'all' || expense.category === filter
  );
  const filteredTotal = filtered.reduce(
    (sum, expense) => sum + expense.price * expense.quantity,
    0
  );

  return (
    <section className="panel">
      <div className="expense-list__header">
        <h2 className="panel__title">Список витрат</h2>
        <p className="expense-list__total">
          Сума у вибраній категорії: <strong>{formatMoney(filteredTotal)}</strong>
        </p>
      </div>

      <label className="field field--inline">
        <span>Категорія</span>
        <select
          value={filter}
          onChange={(event) =>
            onFilterChange(event.target.value as Category | 'all')
          }
        >
          <option value="all">Усі категорії</option>
          {CATEGORIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      {filtered.length === 0 ? (
        <p className="expense-list__empty">Витрат у цій категорії ще немає.</p>
      ) : (
        <div className="expense-list__scroll">
          <table className="expense-table">
            <thead>
              <tr>
                <th>Назва</th>
                <th>Категорія</th>
                <th>Ціна</th>
                <th>К-ть</th>
                <th>Вартість</th>
                <th aria-label="Дії" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((expense) => (
                <tr key={expense.id}>
                  <td>{expense.name}</td>
                  <td>{expense.category}</td>
                  <td>{formatMoney(expense.price)}</td>
                  <td>{expense.quantity}</td>
                  <td>
                    <strong>{formatMoney(expense.price * expense.quantity)}</strong>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn--danger"
                      onClick={() => onDeleteExpense(expense.id)}
                    >
                      Видалити
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ExpenseList;
