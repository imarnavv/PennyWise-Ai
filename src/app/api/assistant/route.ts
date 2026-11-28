import { NextResponse } from 'next/server';

// PennyWise runs its assistant locally with deterministic, rule-based helpers.
// No external AI provider, API key, or paid network request is used.

type Goal = { name?: string; target?: number; saved?: number };
type Ingredient = { name?: string; quantity?: string };
type Context = {
  bank?: number;
  remainingBudget?: number;
  monthlyExpenses?: number;
  goals?: Goal[];
  ingredients?: Ingredient[];
};

const inr = (value: number) => `₹${Math.max(0, Math.round(value)).toLocaleString('en-IN')}`;

function localReply(message: string, context: Context = {}) {
  const q = message.toLowerCase();
  const bank = Number.isFinite(context.bank) ? Number(context.bank) : 8377;
  const remaining = Number.isFinite(context.remainingBudget) ? Number(context.remainingBudget) : 0;
  const goals = Array.isArray(context.goals) ? context.goals : [];
  const ingredients = Array.isArray(context.ingredients) ? context.ingredients : [];
  const inventory = ingredients.map((item) => (item.name || '').toLowerCase()).filter(Boolean);
  const amountMatch = message.match(/(?:₹|rs\.?\s?|inr\s?)(\d+(?:,\d{3})*(?:\.\d+)?)/i) || message.match(/\b(\d+(?:,\d{3})*(?:\.\d+)?)\s?(?:rupees|rs)\b/i);
  const amount = amountMatch ? Number(amountMatch[1].replace(/,/g, '')) : null;

  if (/categor(y|ise|ize)|what category|classif/.test(q)) {
    const item = message.replace(/categor(y|ise|ize)|what category|classif(y|y this)|please|this expense|expense/gi, '').trim();
    const name = item || message;
    const s = name.toLowerCase();
    let category = 'Other';
    if (/milk|bread|egg|food|grocery|vegetable|fruit|snack|tea|coffee|meal|dinner|lunch|onion|potato/.test(s)) category = 'Food and groceries';
    else if (/auto|uber|ola|bus|train|fuel|petrol|cab/.test(s)) category = 'Transportation';
    else if (/sip|mutual fund|investment/.test(s)) category = 'Investments';
    else if (/recharge|electricity|bill|wifi|internet/.test(s)) category = 'Bills';
    else if (/book|notebook|course|exam|college/.test(s)) category = 'Education';
    else if (/shirt|shoe|shopping/.test(s)) category = 'Shopping';
    else if (/movie|game|concert/.test(s)) category = 'Entertainment';
    else if (/soap|shampoo|haircut|cream/.test(s)) category = 'Personal care';
    return `My local suggestion for “${name}” is **${category}**. This is only a suggestion—choose another category if it fits better. I have not created or changed a transaction.`;
  }

  if (/afford|spend|buy|purchase/.test(q) && amount !== null) {
    const protectedTargets = goals.reduce((sum, goal) => sum + Math.max(0, Number(goal.target || 0) - Number(goal.saved || 0)), 0);
    const afterPurchase = bank - amount;
    const withinBudget = amount <= remaining;
    const comfortable = afterPurchase >= protectedTargets && withinBudget;
    return `Here is a quick local check for ${inr(amount)}:\n\n• Bank balance: ${inr(bank)}\n• Remaining monthly budget: ${inr(remaining)}\n• Bank balance after purchase: ${inr(afterPurchase)}\n• Unfunded goal targets (not deducted from your bank): ${inr(protectedTargets)}\n\n${comfortable ? 'This looks manageable against the current monthly budget.' : withinBudget ? 'Your monthly budget can cover it, but it would reduce the money available for your other goals.' : 'This would exceed your remaining monthly budget. I would avoid it or choose a cheaper option.'} Cash is unknown, so this check only considers the bank figure and budget supplied by the app. This is guidance only; no transaction has been saved.`;
  }

  if (/balance|how much.*bank|bank.*how much/.test(q)) {
    return `Your PennyWise bank balance is ${inr(bank)}. Your remaining monthly budget is ${inr(remaining)}. Cash is marked as unknown, not zero. Planned reserves and goals are not treated as bank deductions. This assistant cannot see your actual bank account; it only uses the balance you've entered in PennyWise.`;
  }

  if (/budget|save|saving|cut.*spend|spending/.test(q)) {
    const unfunded = goals.filter((g) => Number(g.target || 0) > Number(g.saved || 0));
    const goalText = unfunded.length ? unfunded.map((g) => `${g.name || 'Goal'}: ${inr(Number(g.target || 0) - Number(g.saved || 0))} left`).join('\n') : 'Your listed goals are currently funded.';
    return `A practical plan based on the figures saved in PennyWise:\n\n• Remaining monthly budget: ${inr(remaining)}\n• Current bank balance: ${inr(bank)}\n• Keep essential food and travel spending first.\n• Pause non-essential shopping and impulse purchases until your next income arrives.\n• Log every expense so the budget stays useful.\n\nGoal progress:\n${goalText}\n\nThese goals are earmarks only. PennyWise has not moved or reserved money in your bank account.`;
  }

  if (/recipe|cook|dish|meal|breakfast|lunch|dinner|ingredients|what can i make/.test(q)) {
    const has = (term: string) => inventory.some((item) => item.includes(term));
    const recipes = [
      { name: 'Masala egg toast', keys: ['egg', 'bread'], cost: '₹20–30', time: '12 minutes', method: 'Sauté onion and green chilli in a little mustard oil. Add beaten egg, salt and turmeric, scramble, then serve with toasted bread.' },
      { name: 'Sattu drink', keys: ['sattu'], cost: '₹8–15', time: '5 minutes', method: 'Mix sattu with water, black salt, roasted cumin if available, lemon if available, and chopped green chilli. Stir until smooth.' },
      { name: 'Suji upma', keys: ['suji'], cost: '₹12–20', time: '15 minutes', method: 'Dry-roast suji. Sauté onion and chilli in a little oil, add water and salt, then slowly stir in suji until fluffy.' },
      { name: 'Moong chilla', keys: ['moong'], cost: '₹15–25', time: '20 minutes plus soaking', method: 'Soak moong until soft, grind with chilli and salt, spread a thin batter on a lightly oiled pan and cook both sides.' },
    ];
    const available = recipes.filter((r) => r.keys.some(has));
    if (available.length) {
      return `Here are affordable ideas using ingredients listed in your kitchen:\n\n${available.slice(0, 3).map((r) => `**${r.name}** · ${r.cost} · ${r.time}\n${r.method}`).join('\n\n')}\n\nCosts are rough estimates, not live prices. Check quantities and expiry dates before cooking.`;
    }
    return 'I can suggest simple, low-cost meals from your inventory. Your current list includes staples such as suji, sattu, moong, eggs, bread, milk and vegetables. Try asking “How do I make suji upma?” or “Give me a meal using moong.”';
  }

  if (/hello|hi\b|hey\b|good morning|good evening/.test(q)) {
    return 'Hey! I’m PennyWise, your free, on-device-style money and kitchen helper. I can suggest expense categories, check a purchase against your saved budget, help plan savings, and recommend affordable meals from your inventory. What would you like to work on?';
  }

  return 'I’m running in Free Mode, so I use built-in rules and the information you have saved in PennyWise—there are no paid AI calls. I can help with expense categories, budget checks, savings ideas and affordable recipes. Try “Can I afford ₹150 for dinner?”, “Categorise milk ₹30”, or “What can I cook with eggs and bread?”';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body || typeof body.message !== 'string' || !body.message.trim()) {
      return NextResponse.json({ reply: 'Tell me what you would like help with.' }, { status: 400 });
    }
    return NextResponse.json({ reply: localReply(body.message.trim(), body.context || {}), mode: 'free-local' });
  } catch {
    return NextResponse.json({ reply: 'I could not read that message. Please try again.' }, { status: 400 });
  }
}
