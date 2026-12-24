import { useState, type FormEvent } from 'react';
import { CATEGORIES, type Category } from './types';

interface ExpenseFormProps {
  onAddExpense: (name: string, category: Category, price: number, quantity: number) => void;
}

function ExpenseForm({ onAddExpense }: ExpenseFormProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Транспорт');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setErrorMessage('Вкажіть назву витрати (не лише пробіли).');
      return;
    }

    const parsedPrice = Number(price.replace(',', '.'));
    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      setErrorMessage('Ціна за одиницю має бути додатним числом.');
      return;
    }

    const parsedQuantity = Number(quantity.replace(',', '.'));
    if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
      setErrorMessage('Кількість має бути додатним цілим числом.');
      return;
    }

    onAddExpense(trimmedName, category, parsedPrice, parsedQuantity);

    setName('');
    setPrice('');
    setQuantity('1');
    setErrorMessage('');
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2 className="panel__title">Додати витрату</h2>

      <div className="panel__grid">
        <label className="field">
          <span>Назва витрати *</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Наприклад: Ніч у готелі"
          />
        </label>

        <label className="field">
          <span>Категорія</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value as Category)}
          >
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Ціна за одиницю, грн *</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="any"
            value={price}
            onChange={(event) => setPrice(event.target.value)}
            placeholder="Наприклад: 1200"
          />
        </label>

        <label className="field">
          <span>Кількість *</span>
          <input
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            placeholder="Наприклад: 3"
          />
        </label>
      </div>

      {errorMessage && <p className="form-message form-message--error">{errorMessage}</p>}

      <button type="submit" className="btn btn--primary">
        Додати витрату
      </button>
    </form>
  );
}

export default ExpenseForm;
