import { useState, type FormEvent } from 'react';

interface TripSettingsProps {
  name: string;
  budget: number;
  onApply: (name: string, budget: number) => void;
}

function TripSettings({ name, budget, onApply }: TripSettingsProps) {
  const [nameValue, setNameValue] = useState(name);
  const [budgetValue, setBudgetValue] = useState(
    budget > 0 ? String(budget) : ''
  );
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = nameValue.trim();

    if (!trimmedName) {
      setErrorMessage('Вкажіть назву подорожі.');
      return;
    }

    const parsedBudget = Number(budgetValue.replace(',', '.'));
    if (!Number.isFinite(parsedBudget) || parsedBudget <= 0) {
      setErrorMessage('Бюджет має бути додатним числом.');
      return;
    }

    setErrorMessage('');
    onApply(trimmedName, parsedBudget);
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2 className="panel__title">Налаштування подорожі</h2>

      <div className="panel__grid">
        <label className="field">
          <span>Назва подорожі *</span>
          <input
            type="text"
            value={nameValue}
            onChange={(event) => setNameValue(event.target.value)}
            placeholder="Наприклад: Відпустка в Карпатах"
          />
        </label>

        <label className="field">
          <span>Загальний бюджет, грн *</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={budgetValue}
            onChange={(event) => setBudgetValue(event.target.value)}
            placeholder="Наприклад: 10000"
          />
        </label>
      </div>

      {errorMessage && <p className="form-message form-message--error">{errorMessage}</p>}

      <button type="submit" className="btn btn--primary">
        Зберегти налаштування
      </button>
    </form>
  );
}

export default TripSettings;
