import {
  AppData,
  RecurringPayment,
  Transaction,
  formatLocalDateKey,
} from './types';

export const money = (n: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

const SEED_TX_IDS = new Set(['t1', 't2', 't3', 't4', 't5']);

export function balance(data: AppData, account: 'bank' | 'cash') {
  const base =
    account === 'bank'
      ? Number.isFinite(data.bank)
        ? Number(data.bank)
        : 8377
      : Number.isFinite(data.cash as number)
      ? Number(data.cash)
      : 0;

  return (
    base +
    data.transactions
      .filter((t) => t.account === account && !t.planned && !SEED_TX_IDS.has(t.id))
      .reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0)
  );
}

export function totals(data: AppData) {
  const expenses = data.transactions.filter((t) => t.type === 'expense' && !t.planned);
  const income = data.transactions.filter((t) => t.type === 'income' && !t.planned);
  const now = new Date();
  const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const monthExpenses = expenses
    .filter((t) => t.date.startsWith(month))
    .reduce((s, t) => s + t.amount, 0);
  const monthIncome = income
    .filter((t) => t.date.startsWith(month))
    .reduce((s, t) => s + t.amount, 0);

  return {
    monthExpenses,
    monthIncome,
    allExpenses: expenses.reduce((s, t) => s + t.amount, 0),
    daily: monthExpenses / Math.max(1, now.getDate()),
    remaining: Math.max(0, data.monthlyBudget - monthExpenses),
    savingsRate: monthIncome ? Math.round(((monthIncome - monthExpenses) / monthIncome) * 100) : 0,
  };
}

export function suggestCategory(title: string) {
  const s = title.toLowerCase();
  if (/milk|bread|egg|food|grocery|vegetable|fruit|snack|tea|coffee|meal|dinner|lunch|sattu|suji|chura|moong/.test(s))
    return 'Food and groceries';
  if (/auto|uber|ola|bus|train|fuel|petrol|rapido|metro/.test(s)) return 'Transportation';
  if (/sip|mutual fund|investment|ppf|nps/.test(s)) return 'Investments';
  if (/recharge|electricity|bill|wifi|internet|jio|airtel|netflix/.test(s)) return 'Bills';
  if (/book|notebook|course|exam|college|codetantra/.test(s)) return 'Education';
  if (/shirt|shoe|shopping|joggers|cargo|corduroy/.test(s)) return 'Shopping';
  if (/movie|game|concert|valorant/.test(s)) return 'Entertainment';
  if (/soap|shampoo|haircut|cream|conditioner/.test(s)) return 'Personal care';
  return 'Other';
}

export const categories = [
  'Food and groceries',
  'Transportation',
  'Personal care',
  'Entertainment',
  'Cigarettes',
  'Shopping',
  'Education',
  'Bills',
  'Health',
  'Investments',
  'Other',
];

export function parseIsoDate(dateStr: string): Date {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y || 2026, (m || 1) - 1, d || 1);
}

export function isRecurringCompleted(payment: RecurringPayment, upToDateKey?: string): boolean {
  if (payment.durationType === 'occurrences' && payment.maxOccurrences) {
    const recorded = payment.occurrencesRecorded ?? 0;
    if (recorded >= payment.maxOccurrences) return true;
  }
  if (payment.durationType === 'until_date' && payment.endDate) {
    const refKey = upToDateKey || formatLocalDateKey(new Date());
    if (payment.endDate < refKey) return true;
  }
  return false;
}

export function getRecurringOccurrencesInMonth(
  payment: RecurringPayment,
  year: number,
  monthIndex0: number
): string[] {
  if (!payment.active) return [];
  const startStr = payment.startDate || `2026-11-${String(payment.day || 1).padStart(2, '0')}`;
  const startDate = parseIsoDate(startStr);
  const monthStart = new Date(year, monthIndex0, 1);
  const daysInMonth = new Date(year, monthIndex0 + 1, 0).getDate();
  const monthEnd = new Date(year, monthIndex0, daysInMonth);

  if (payment.durationType === 'until_date' && payment.endDate) {
    const endLimit = parseIsoDate(payment.endDate);
    if (endLimit < monthStart) return [];
  }

  const dates: string[] = [];
  const freq = payment.frequency || 'monthly';

  if (freq === 'monthly') {
    const anchorDay = startDate.getDate() || payment.day || 1;
    const dueDay = Math.min(anchorDay, daysInMonth);
    const candidate = new Date(year, monthIndex0, dueDay);
    if (candidate >= startDate && candidate <= monthEnd) {
      if (!payment.endDate || payment.durationType !== 'until_date' || candidate <= parseIsoDate(payment.endDate)) {
        dates.push(formatLocalDateKey(candidate));
      }
    }
  } else if (freq === 'weekly') {
    const targetDow = startDate.getDay();
    for (let day = 1; day <= daysInMonth; day++) {
      const candidate = new Date(year, monthIndex0, day);
      if (candidate.getDay() === targetDow && candidate >= startDate) {
        if (!payment.endDate || payment.durationType !== 'until_date' || candidate <= parseIsoDate(payment.endDate)) {
          dates.push(formatLocalDateKey(candidate));
        }
      }
    }
  } else if (freq === 'yearly') {
    const anchorMonth = startDate.getMonth();
    const anchorDay = startDate.getDate();
    if (anchorMonth === monthIndex0) {
      const dueDay = Math.min(anchorDay, daysInMonth);
      const candidate = new Date(year, monthIndex0, dueDay);
      if (candidate >= startDate) {
        if (!payment.endDate || payment.durationType !== 'until_date' || candidate <= parseIsoDate(payment.endDate)) {
          dates.push(formatLocalDateKey(candidate));
        }
      }
    }
  }

  if (payment.durationType === 'occurrences' && payment.maxOccurrences) {
    const alreadyRecorded = payment.occurrencesRecorded ?? 0;
    const remainingSlots = Math.max(0, payment.maxOccurrences - alreadyRecorded);
    return dates.slice(0, remainingSlots);
  }

  return dates;
}

export function getNextOccurrenceDate(payment: RecurringPayment, fromDateKey?: string): string | null {
  if (!payment.active || isRecurringCompleted(payment, fromDateKey)) return null;
  const fromKey = fromDateKey || formatLocalDateKey(new Date());
  const base = parseIsoDate(fromKey);
  const start = parseIsoDate(payment.startDate || fromKey);
  const cursorStart = start > base ? start : base;

  for (let mOffset = 0; mOffset < 24; mOffset++) {
    const d = new Date(cursorStart.getFullYear(), cursorStart.getMonth() + mOffset, 1);
    const occs = getRecurringOccurrencesInMonth(payment, d.getFullYear(), d.getMonth());
    for (const occ of occs) {
      if (occ >= fromKey) {
        if (!payment.endDate || payment.durationType !== 'until_date' || occ <= payment.endDate) {
          return occ;
        }
      }
    }
  }
  return null;
}

export function getUpcomingPaymentTotals(payments: RecurringPayment[], fromDateKey?: string) {
  const refKey = fromDateKey || formatLocalDateKey(new Date());
  const refDate = parseIsoDate(refKey);
  const next30End = new Date(refDate.getFullYear(), refDate.getMonth(), refDate.getDate() + 30);
  const next30Key = formatLocalDateKey(next30End);

  let next30Total = 0;
  let next30Count = 0;
  let allScheduledTotal = 0;

  for (const p of payments) {
    if (!p.active || isRecurringCompleted(p, refKey)) continue;
    for (let mOffset = 0; mOffset < 12; mOffset++) {
      const d = new Date(refDate.getFullYear(), refDate.getMonth() + mOffset, 1);
      const occs = getRecurringOccurrencesInMonth(p, d.getFullYear(), d.getMonth());
      for (const occ of occs) {
        if (occ >= refKey) {
          allScheduledTotal += p.amount;
          if (occ <= next30Key) {
            next30Total += p.amount;
            next30Count += 1;
          }
        }
      }
    }
  }

  return { next30Total, next30Count, allScheduledTotal };
}
