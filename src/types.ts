export const CATEGORIES = [
  'Транспорт',
  'Проживання',
  'Харчування',
  'Розваги',
  'Інше',
] as const;

export type Category = (typeof CATEGORIES)[number];

export interface Expense {
  id: number;
  name: string;
  category: Category;
  price: number;
  quantity: number;
}

export interface TripData {
  name: string;
  budget: number;
  expenses: Expense[];
}
