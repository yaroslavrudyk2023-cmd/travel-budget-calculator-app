import { useEffect, useState } from 'react';
import TripSettings from './TripSettings';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import BudgetSummary from './BudgetSummary';
import { loadTrip, saveTrip } from './storage';
import { exportTripToPdf } from './exportPdf';
import { exportTripToExcel } from './exportExcel';
import type { Category, Expense } from './types';
import './App.css';

function App() {
  const [trip, setTrip] = useState(loadTrip);
  const [filter, setFilter] = useState<Category | 'all'>('all');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    saveTrip(trip);
  }, [trip]);

  const applyTripSettings = (name: string, budget: number) => {
    setTrip((prev) => ({ ...prev, name, budget }));
  };

  const addExpense = (
    name: string,
    category: Category,
    price: number,
    quantity: number
  ) => {
    const newExpense: Expense = {
      id: Date.now(),
      name,
      category,
      price,
      quantity,
    };
    setTrip((prev) => ({ ...prev, expenses: [...prev.expenses, newExpense] }));
  };

  const deleteExpense = (id: number) => {
    setTrip((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((expense) => expense.id !== id),
    }));
  };

  const clearPlan = () => {
    setTrip({ name: '', budget: 0, expenses: [] });
    setFilter('all');
    setConfirmClear(false);
  };

  const totalExpenses = trip.expenses.reduce(
    (sum, expense) => sum + expense.price * expense.quantity,
    0
  );
  const balance = trip.budget - totalExpenses;
  const usedPercent =
    trip.budget > 0 ? (totalExpenses / trip.budget) * 100 : 0;

  return (
    <main className="page">
      <h1 className="page__title">Калькулятор бюджету подорожі</h1>

      <div className="page__columns">
        <div className="page__column page__column--forms">
          <TripSettings
            name={trip.name}
            budget={trip.budget}
            onApply={applyTripSettings}
          />
          <ExpenseForm onAddExpense={addExpense} />
          <BudgetSummary
            tripName={trip.name}
            budget={trip.budget}
            totalExpenses={totalExpenses}
            balance={balance}
            usedPercent={usedPercent}
          />
          <div className="export-actions">
            <button
              type="button"
              className="btn btn--export"
              onClick={() =>
                exportTripToPdf({
                  trip,
                  totalExpenses,
                  balance,
                  usedPercent,
                  filter,
                })
              }
            >
              Експортувати звіт у PDF
            </button>
            <button
              type="button"
              className="btn btn--export"
              onClick={() =>
                exportTripToExcel({
                  trip,
                  totalExpenses,
                  balance,
                  usedPercent,
                  filter,
                })
              }
            >
              Експортувати звіт у Excel
            </button>
          </div>
        </div>

        <div className="page__column">
          <ExpenseList
            expenses={trip.expenses}
            filter={filter}
            onFilterChange={setFilter}
            onDeleteExpense={deleteExpense}
          />

          <div className="clear-panel">
            {!confirmClear ? (
              <button
                type="button"
                className="btn btn--danger"
                onClick={() => setConfirmClear(true)}
              >
                Очистити план
              </button>
            ) : (
              <div className="clear-panel__confirm">
                <p>Видалити назву подорожі, бюджет і всі витрати?</p>
                <div className="clear-panel__actions">
                  <button
                    type="button"
                    className="btn btn--danger"
                    onClick={clearPlan}
                  >
                    Так, очистити
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setConfirmClear(false)}
                  >
                    Скасувати
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default App;
