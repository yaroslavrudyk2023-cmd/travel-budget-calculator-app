import type { Category, Expense, TripData } from './types';
import { CATEGORIES } from './types';

const STORAGE_KEY = 'travel-budget-plan';

export const emptyTrip: TripData = {
  name: '',
  budget: 0,
  expenses: [],
};

function isValidCategory(value: unknown): value is Category {
  return (
    typeof value === 'string' && (CATEGORIES as readonly string[]).includes(value)
  );
}

function isPositiveNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function parseTrip(raw: string | null): TripData {
  if (!raw) return emptyTrip;

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return emptyTrip;
  }

  if (!parsed || typeof parsed !== 'object') return emptyTrip;
  const source = parsed as Record<string, unknown>;

  const expenses: Expense[] = Array.isArray(source.expenses)
    ? source.expenses
        .map((item, index): Expense | null => {
          if (!item || typeof item !== 'object') return null;
          const entry = item as Record<string, unknown>;
          if (
            typeof entry.name !== 'string' ||
            entry.name.trim() === '' ||
            !isValidCategory(entry.category) ||
            !isPositiveNumber(entry.price) ||
            !isPositiveNumber(entry.quantity) ||
            !Number.isInteger(entry.quantity)
          ) {
            return null;
          }
          return {
            id: typeof entry.id === 'number' ? entry.id : index + 1,
            name: entry.name,
            category: entry.category,
            price: entry.price,
            quantity: entry.quantity,
          };
        })
        .filter((item): item is Expense => item !== null)
    : [];

  return {
    name: typeof source.name === 'string' ? source.name : '',
    budget: isPositiveNumber(source.budget) ? source.budget : 0,
    expenses,
  };
}

export function loadTrip(): TripData {
  try {
    return parseTrip(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyTrip;
  }
}

export function saveTrip(trip: TripData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(trip));
  } catch {
    // Ігноруємо помилки запису в localStorage
  }
}

export function formatMoney(value: number): string {
  const formatted = new Intl.NumberFormat('uk-UA', {
    maximumFractionDigits: 2,
  }).format(Math.abs(value));
  return `${formatted} грн`;
}
