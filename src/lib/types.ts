export type Account = 'bank' | 'cash';

export type Transaction = {
  id: string;
  type: 'expense' | 'income';
  title: string;
  amount: number;
  category: string;
  account: Account;
  date: string;
  note?: string;
  recurringId?: string;
  planned?: boolean;
};

export type Ingredient = {
  id: string;
  name: string;
  quantity: string;
  expiry?: string;
  group: string;
  lowStockThreshold?: number;
  purchasedCount?: number;
  consumedCount?: number;
};

export type Goal = {
  id: string;
  name: string;
  target: number;
  saved: number;
  due: string;
  kind: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  date: string;
  detail?: string;
  kind: 'event' | 'birthday' | 'bill' | 'income';
};

export type RecurringFrequency = 'weekly' | 'monthly' | 'yearly';
export type RecurringDurationType = 'never' | 'until_date' | 'occurrences';

export type RecurringPayment = {
  id: string;
  name: string;
  amount: number;
  category: string;
  account: Account;
  kind: 'sip' | 'subscription' | 'recharge' | 'bill';
  startDate: string; // YYYY-MM-DD — anchors day/weekday/month-day
  day: number; // 1..31 derived from startDate for backwards compatibility
  frequency: RecurringFrequency;
  durationType: RecurringDurationType;
  endDate?: string; // YYYY-MM-DD when durationType === 'until_date'
  maxOccurrences?: number; // positive integer when durationType === 'occurrences'
  occurrencesRecorded?: number;
  active: boolean;
  autoDeduct: boolean; // true = automatic local simulation, false = reminder/manual
  lastProcessedDate?: string; // YYYY-MM-DD
  lastProcessedMonth?: string; // YYYY-MM
};

export type CookedMealRecord = {
  id: string;
  recipeId: string;
  recipeName: string;
  cookedAt: string; // ISO string or YYYY-MM-DD
  dateKey: string; // YYYY-MM-DD
  consumedSummary: string[];
  loggedExpenseAmount?: number;
};

export type MealPreferences = {
  repetitionWindowDays: 7 | 15 | 30;
  mealSlot: 'Any' | 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  cuisineStyle: 'Any' | 'Indian / Street' | 'Quick Pantry' | 'Comfort Bowl' | 'Light & Savoury';
  maxBudget?: number;
  equipmentNote?: string;
};

export type HorrorIntensity = 'subtle' | 'balanced' | 'full';

export type AppData = {
  bank: number;
  cash: number | null;
  transactions: Transaction[];
  ingredients: Ingredient[];
  goals: Goal[];
  monthlyBudget: number;
  monthlyIncome: number;
  events?: CalendarEvent[];
  recurringPayments?: RecurringPayment[];
  cookedMeals?: CookedMealRecord[];
  mealPreferences?: MealPreferences;
  horrorIntensity?: HorrorIntensity;
  soundEnabled?: boolean;
  ambientDroneEnabled?: boolean;
  shoppingList?: string[];
};

const todayIso = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
};

export const seedData: AppData = {
  bank: 8377,
  cash: null,
  monthlyBudget: 8000,
  monthlyIncome: 0,
  horrorIntensity: 'balanced',
  soundEnabled: true,
  ambientDroneEnabled: false,
  mealPreferences: {
    repetitionWindowDays: 15,
    mealSlot: 'Any',
    cuisineStyle: 'Any',
    maxBudget: 60,
    equipmentNote: 'Stovetop, tawa & basic pan',
  },
  cookedMeals: [],
  shoppingList: [],
  transactions: [
    {
      id: 't1',
      type: 'expense',
      title: 'Groceries & milk',
      amount: 145,
      category: 'Food and groceries',
      account: 'cash',
      date: '2026-11-17',
    },
    {
      id: 't2',
      type: 'expense',
      title: 'Auto fare',
      amount: 60,
      category: 'Transportation',
      account: 'cash',
      date: '2026-11-17',
    },
    {
      id: 't3',
      type: 'expense',
      title: 'Mobile recharge',
      amount: 239,
      category: 'Bills',
      account: 'bank',
      date: '2026-11-16',
    },
    {
      id: 't4',
      type: 'expense',
      title: 'Breakfast',
      amount: 55,
      category: 'Food and groceries',
      account: 'cash',
      date: '2026-11-16',
    },
    {
      id: 't5',
      type: 'expense',
      title: 'Notebook',
      amount: 85,
      category: 'Education',
      account: 'cash',
      date: '2026-11-15',
    },
  ],
  ingredients: [
    ['Milk', '500 ml', 'Dairy'],
    ['Bread', '1 packet', 'Bakery'],
    ['Suji', '1 pack', 'Grains'],
    ['Sattu', '1 pack', 'Grains'],
    ['Chura', '1 pack', 'Grains'],
    ['Eggs', '6 pieces', 'Protein'],
    ['Moong', '1 pack', 'Pulses'],
    ['Black chana', '1 pack', 'Pulses'],
    ['Peanuts', '1 pack', 'Nuts'],
    ['Cashews', '100 g', 'Nuts'],
    ['Almonds', '50 g', 'Nuts'],
    ['Raisins', '50 g', 'Nuts'],
    ['Mustard oil', '1 litre', 'Pantry'],
    ['Turmeric', '1 pack', 'Spices'],
    ['Red chilli powder', '1 pack', 'Spices'],
    ['Coriander powder', '1 pack', 'Spices'],
    ['Maggi masala', '1 pack', 'Spices'],
    ['Salt', '1 pack', 'Spices'],
    ['Black salt', '1 pack', 'Spices'],
    ['Green chillies', 'A few', 'Vegetables'],
    ['Coriander leaves', '1 bunch', 'Vegetables'],
    ['Onions', '3–4 pieces', 'Vegetables'],
    ['Tomato', '1 piece', 'Vegetables'],
    ['Muesli', '1 pack', 'Breakfast'],
    ['Cornflakes', '1 pack', 'Breakfast'],
    ['Horlicks', '1 pack', 'Breakfast'],
    ['Mixtures & snacks', 'Some', 'Snacks'],
  ].map((x, i) => ({
    id: 'i' + i,
    name: x[0],
    quantity: x[1],
    group: x[2],
    purchasedCount: 0,
    consumedCount: 0,
  })),
  events: [
    {
      id: 'e1',
      title: 'Girlfriend’s birthday',
      date: '2026-11-30',
      detail: 'Birthday reminder',
      kind: 'birthday',
    },
    {
      id: 'e2',
      title: 'Expected income',
      date: '2026-12-05',
      detail: '₹12,000 expected · Not received yet',
      kind: 'income',
    },
  ],
  recurringPayments: [
    {
      id: 'sip-union',
      name: 'Union Bank mutual fund SIP',
      amount: 2000,
      day: 26,
      startDate: '2026-11-26',
      frequency: 'monthly',
      durationType: 'never',
      occurrencesRecorded: 0,
      account: 'bank',
      category: 'Investments',
      kind: 'sip',
      active: true,
      autoDeduct: true,
    },
  ],
  goals: [
    { id: 'g1', name: 'Birthday fund', target: 600, saved: 0, due: '2026-11-30', kind: 'Occasion' },
    { id: 'g2', name: 'Emergency reserve', target: 500, saved: 0, due: '2026-12-05', kind: 'Safety' },
    { id: 'g3', name: 'SIP reserve', target: 2000, saved: 2000, due: '2026-11-26', kind: 'Investment' },
  ],
};

export function formatLocalDateKey(date: Date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function getTodayKey(): string {
  return formatLocalDateKey(new Date()) || todayIso();
}
