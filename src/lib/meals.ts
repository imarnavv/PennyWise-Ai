import { CookedMealRecord, Ingredient, MealPreferences } from './types';

export interface RecipeIngredientSpec {
  name: string;
  quantityDisplay: string;
  matchKeys: string[];
  deductAmount: number;
  unit: string;
  required: boolean;
}

export interface KitchenRecipe {
  id: string;
  name: string;
  description: string;
  mealSlot: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  cuisineStyle: 'Indian / Street' | 'Quick Pantry' | 'Comfort Bowl' | 'Light & Savoury';
  prepTime: string;
  cookTime: string;
  estimatedCost: number;
  estimatedCostLabel: string;
  ingredients: RecipeIngredientSpec[];
  steps: string[];
}

export interface EvaluatedRecipe {
  recipe: KitchenRecipe;
  canCookCore: boolean;
  consumedIngredients: {
    name: string;
    quantityDisplay: string;
    deductAmount: number;
    unit: string;
    inventoryItemId?: string;
    currentQuantityLabel?: string;
  }[];
  missingRequired: RecipeIngredientSpec[];
  missingOptional: RecipeIngredientSpec[];
  score: number;
  recentlyCookedDaysAgo: number | null;
}

export const KITCHEN_RECIPES: KitchenRecipe[] = [
  {
    id: 'sattu-chilla',
    name: 'Sattu Chilla',
    description: 'Savory roasted Bengal gram pancakes spiced with onion, green chilli, and herbs—quick, filling, and easy on the budget.',
    mealSlot: 'Breakfast',
    cuisineStyle: 'Indian / Street',
    prepTime: '8 min',
    cookTime: '12 min',
    estimatedCost: 18,
    estimatedCostLabel: '₹15–22',
    ingredients: [
      { name: 'Sattu', quantityDisplay: '80 g', matchKeys: ['sattu'], deductAmount: 80, unit: 'g', required: true },
      { name: 'Onions', quantityDisplay: '1 medium (chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Green chillies', quantityDisplay: '1–2 (chopped)', matchKeys: ['chilli'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Salt', quantityDisplay: 'To taste', matchKeys: ['salt'], deductAmount: 0, unit: '', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Whisk sattu with water until smooth and lump-free like a medium batter.',
      'Fold in finely chopped onion, green chilli, and salt if using.',
      'Warm a tawa or pan with a few drops of mustard oil.',
      'Pour and spread a ladle of batter, cook 2–3 minutes until golden at the edges, flip, and finish cooking.',
    ],
  },
  {
    id: 'masala-suji-pancakes',
    name: 'Masala Suji Pancakes',
    description: 'Crisp-edged savory semolina pancakes with mild spice warmth and soft centers.',
    mealSlot: 'Breakfast',
    cuisineStyle: 'Quick Pantry',
    prepTime: '10 min',
    cookTime: '12 min',
    estimatedCost: 22,
    estimatedCostLabel: '₹18–26',
    ingredients: [
      { name: 'Suji', quantityDisplay: '90 g', matchKeys: ['suji'], deductAmount: 90, unit: 'g', required: true },
      { name: 'Onions', quantityDisplay: '1 small (finely chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Green chillies', quantityDisplay: '1 (chopped)', matchKeys: ['chilli'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Turmeric', quantityDisplay: '1/4 tsp', matchKeys: ['turmeric'], deductAmount: 0, unit: '', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Combine suji, a pinch of turmeric, salt, chopped onion, and green chilli with enough water to form a pourable batter; rest 5 minutes.',
      'Heat a pan lightly with mustard oil over medium heat.',
      'Spoon small rounds of batter and cook until bubbles form and the base turns golden.',
      'Flip gently and cook for another 1–2 minutes before serving hot.',
    ],
  },
  {
    id: 'egg-masala-toast',
    name: 'Egg Masala Toast',
    description: 'Spiced scrambled egg piled over golden toasted bread slices for a fast, protein-rich meal.',
    mealSlot: 'Breakfast',
    cuisineStyle: 'Quick Pantry',
    prepTime: '5 min',
    cookTime: '8 min',
    estimatedCost: 28,
    estimatedCostLabel: '₹22–32',
    ingredients: [
      { name: 'Eggs', quantityDisplay: '2 pieces', matchKeys: ['egg'], deductAmount: 2, unit: 'pieces', required: true },
      { name: 'Bread', quantityDisplay: '2 slices', matchKeys: ['bread'], deductAmount: 2, unit: 'slices', required: true },
      { name: 'Onions', quantityDisplay: '1 small (chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Green chillies', quantityDisplay: '1 (chopped)', matchKeys: ['chilli'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Beat eggs with a pinch of salt and turmeric.',
      'Sauté chopped onion and green chilli in a little oil for 1 minute.',
      'Pour in the eggs and scramble gently until softly set.',
      'Toast bread slices until crisp and top with the warm spiced egg.',
    ],
  },
  {
    id: 'besan-veg-pancakes',
    name: 'Besan-Style Vegetable Pancakes',
    description: 'Savory gram-flour style pancakes studded with onion, tomato, and fresh aromatics.',
    mealSlot: 'Lunch',
    cuisineStyle: 'Indian / Street',
    prepTime: '10 min',
    cookTime: '14 min',
    estimatedCost: 25,
    estimatedCostLabel: '₹20–30',
    ingredients: [
      { name: 'Sattu', quantityDisplay: '85 g', matchKeys: ['sattu', 'besan'], deductAmount: 85, unit: 'g', required: true },
      { name: 'Tomato', quantityDisplay: '1 small (finely chopped)', matchKeys: ['tomato'], deductAmount: 1, unit: 'piece', required: true },
      { name: 'Onions', quantityDisplay: '1 medium (chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: true },
      { name: 'Coriander leaves', quantityDisplay: '2 tbsp (chopped)', matchKeys: ['coriander leaves'], deductAmount: 1, unit: 'bunch', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Mix sattu with water into a smooth batter, then stir in chopped onion, tomato, coriander, and salt.',
      'Heat a tawa with a light drizzle of oil.',
      'Spread batter into medium pancakes and cook until golden spots appear underneath.',
      'Flip and cook until crisp and cooked through.',
    ],
  },
  {
    id: 'spicy-peanut-onion-sandwich',
    name: 'Spicy Peanut & Onion Sandwich',
    description: 'Crunchy roasted peanut and spiced onion filling tucked into toasted bread slices.',
    mealSlot: 'Snack',
    cuisineStyle: 'Indian / Street',
    prepTime: '7 min',
    cookTime: '6 min',
    estimatedCost: 20,
    estimatedCostLabel: '₹16–24',
    ingredients: [
      { name: 'Bread', quantityDisplay: '2 slices', matchKeys: ['bread'], deductAmount: 2, unit: 'slices', required: true },
      { name: 'Peanuts', quantityDisplay: '35 g', matchKeys: ['peanut'], deductAmount: 35, unit: 'g', required: true },
      { name: 'Onions', quantityDisplay: '1 small (finely chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Green chillies', quantityDisplay: '1 (finely chopped)', matchKeys: ['chilli'], deductAmount: 1, unit: 'piece', required: false },
    ],
    steps: [
      'Coarsely crush roasted peanuts and mix with finely chopped onion, green chilli, and a pinch of salt or chaat/masala.',
      'Spread the mixture evenly between two slices of bread.',
      'Toast on a skillet or sandwich pan until lightly browned on both sides.',
      'Slice diagonally and serve warm.',
    ],
  },
  {
    id: 'chura-milk-bowl',
    name: 'Chura Milk Bowl',
    description: 'A soothing, no-fuss bowl of flattened rice softened in milk with dried fruit and nuts.',
    mealSlot: 'Breakfast',
    cuisineStyle: 'Comfort Bowl',
    prepTime: '5 min',
    cookTime: '2 min',
    estimatedCost: 16,
    estimatedCostLabel: '₹12–20',
    ingredients: [
      { name: 'Chura', quantityDisplay: '60 g', matchKeys: ['chura', 'poha'], deductAmount: 60, unit: 'g', required: true },
      { name: 'Milk', quantityDisplay: '150 ml', matchKeys: ['milk'], deductAmount: 150, unit: 'ml', required: true },
      { name: 'Almonds', quantityDisplay: '4–5 pieces', matchKeys: ['almond'], deductAmount: 5, unit: 'pieces', required: false },
      { name: 'Raisins', quantityDisplay: '1 tsp', matchKeys: ['raisin'], deductAmount: 5, unit: 'g', required: false },
    ],
    steps: [
      'Briefly rinse chura in a strainer and drain excess water.',
      'Warm or chill milk as preferred and pour over the chura.',
      'Let it rest for 2 minutes until tender.',
      'Top with chopped almonds and raisins before serving.',
    ],
  },
  {
    id: 'moong-savory-chilla',
    name: 'Moong Savory Chilla',
    description: 'Wholesome, protein-packed green moong pancakes with gentle spice notes.',
    mealSlot: 'Lunch',
    cuisineStyle: 'Light & Savoury',
    prepTime: '12 min',
    cookTime: '12 min',
    estimatedCost: 24,
    estimatedCostLabel: '₹18–28',
    ingredients: [
      { name: 'Moong', quantityDisplay: '80 g', matchKeys: ['moong'], deductAmount: 80, unit: 'g', required: true },
      { name: 'Green chillies', quantityDisplay: '1 (chopped)', matchKeys: ['chilli'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Turmeric', quantityDisplay: '1/4 tsp', matchKeys: ['turmeric'], deductAmount: 0, unit: '', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Blend soaked/available moong with green chilli, turmeric, salt, and a splash of water into a smooth batter.',
      'Heat a non-stick or seasoned tawa with a few drops of oil.',
      'Spread a ladle of batter thinly and cook until golden underneath.',
      'Flip and cook briefly until crisp and done.',
    ],
  },
  {
    id: 'spiced-roasted-peanut-chura-mix',
    name: 'Spiced Peanut & Chura Snack Mix',
    description: 'A crunchy evening snack combining toasted chura, roasted peanuts, and savory onion-chilli seasoning.',
    mealSlot: 'Snack',
    cuisineStyle: 'Indian / Street',
    prepTime: '5 min',
    cookTime: '8 min',
    estimatedCost: 15,
    estimatedCostLabel: '₹12–18',
    ingredients: [
      { name: 'Chura', quantityDisplay: '65 g', matchKeys: ['chura', 'poha'], deductAmount: 65, unit: 'g', required: true },
      { name: 'Peanuts', quantityDisplay: '30 g', matchKeys: ['peanut'], deductAmount: 30, unit: 'g', required: true },
      { name: 'Onions', quantityDisplay: '1 small (finely chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Dry-roast or lightly oil-toast chura and peanuts until crisp.',
      'Toss in finely chopped onion, a pinch of black salt or regular salt, and spice mix if desired.',
      'Mix well and serve immediately for maximum crunch.',
    ],
  },
  {
    id: 'tomato-onion-egg-bhurji-bowl',
    name: 'Tomato & Onion Spiced Egg Bowl',
    description: 'Hearty, savory scrambled eggs simmered briefly with tomato, onion, and warm spices for dinner or lunch.',
    mealSlot: 'Dinner',
    cuisineStyle: 'Comfort Bowl',
    prepTime: '7 min',
    cookTime: '10 min',
    estimatedCost: 32,
    estimatedCostLabel: '₹26–36',
    ingredients: [
      { name: 'Eggs', quantityDisplay: '2–3 pieces', matchKeys: ['egg'], deductAmount: 2, unit: 'pieces', required: true },
      { name: 'Onions', quantityDisplay: '1 medium (chopped)', matchKeys: ['onion'], deductAmount: 1, unit: 'piece', required: true },
      { name: 'Tomato', quantityDisplay: '1 medium (chopped)', matchKeys: ['tomato'], deductAmount: 1, unit: 'piece', required: false },
      { name: 'Turmeric', quantityDisplay: '1/4 tsp', matchKeys: ['turmeric'], deductAmount: 0, unit: '', required: false },
      { name: 'Mustard oil', quantityDisplay: '1 tsp', matchKeys: ['oil', 'mustard oil'], deductAmount: 5, unit: 'ml', required: false },
    ],
    steps: [
      'Heat oil in a pan and sauté chopped onions until translucent.',
      'Add chopped tomato and cook until softened, then stir in turmeric and salt.',
      'Pour in beaten eggs and stir gently over medium-low heat until moist and flavorful.',
      'Serve warm on its own or with bread.',
    ],
  },
  {
    id: 'cereal-nut-milk-parfait',
    name: 'Cornflakes & Nut Milk Bowl',
    description: 'Crisp morning flakes paired with milk, almonds, and raisins when you want zero stove time.',
    mealSlot: 'Breakfast',
    cuisineStyle: 'Quick Pantry',
    prepTime: '3 min',
    cookTime: '0 min',
    estimatedCost: 22,
    estimatedCostLabel: '₹18–25',
    ingredients: [
      { name: 'Cornflakes', quantityDisplay: '50 g', matchKeys: ['cornflakes', 'muesli'], deductAmount: 50, unit: 'g', required: true },
      { name: 'Milk', quantityDisplay: '150 ml', matchKeys: ['milk'], deductAmount: 150, unit: 'ml', required: true },
      { name: 'Almonds', quantityDisplay: '4 pieces', matchKeys: ['almond', 'cashew'], deductAmount: 4, unit: 'pieces', required: false },
    ],
    steps: [
      'Scoop cornflakes or muesli into a bowl.',
      'Pour chilled or warm milk right before eating so the crunch stays crisp.',
      'Scatter sliced almonds or raisins on top and enjoy.',
    ],
  },
];

function parseNumericQuantity(qtyStr: string): number | null {
  const cleaned = qtyStr.trim().replace(',', '.');
  const match = cleaned.match(/^(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const val = Number(match[1]);
  return Number.isFinite(val) ? val : null;
}

export function isIngredientAvailable(
  spec: RecipeIngredientSpec,
  ingredients: Ingredient[]
): { available: boolean; item?: Ingredient; numericQty: number | null } {
  const matched = ingredients.find((ing) => {
    const n = ing.name.toLowerCase();
    return spec.matchKeys.some((k) => n.includes(k.toLowerCase()));
  });

  if (!matched) {
    return { available: false, numericQty: null };
  }

  const rawQty = (matched.quantity || '').trim().toLowerCase();
  if (!rawQty || rawQty === '0' || rawQty.startsWith('0 ')) {
    return { available: false, item: matched, numericQty: 0 };
  }

  const num = parseNumericQuantity(rawQty);
  if (num !== null && num <= 0) {
    return { available: false, item: matched, numericQty: 0 };
  }

  // If numeric and a positive deduction is required, ensure enough quantity is present
  if (num !== null && spec.deductAmount > 0 && spec.unit === 'pieces') {
    if (num < Math.min(spec.deductAmount, 1)) {
      return { available: false, item: matched, numericQty: num };
    }
  }

  return { available: true, item: matched, numericQty: num };
}

export function evaluateMeals(
  ingredients: Ingredient[],
  cookedMeals: CookedMealRecord[] = [],
  prefs: MealPreferences = {
    repetitionWindowDays: 15,
    mealSlot: 'Any',
    cuisineStyle: 'Any',
  },
  rotationSeed: number = 0
): EvaluatedRecipe[] {
  const now = new Date();
  const windowDays = prefs.repetitionWindowDays || 15;
  const cutoffMs = now.getTime() - windowDays * 24 * 60 * 60 * 1000;

  const evaluations: EvaluatedRecipe[] = KITCHEN_RECIPES.map((recipe) => {
    let canCookCore = true;
    const consumedIngredients: EvaluatedRecipe['consumedIngredients'] = [];
    const missingRequired: RecipeIngredientSpec[] = [];
    const missingOptional: RecipeIngredientSpec[] = [];

    for (const spec of recipe.ingredients) {
      const check = isIngredientAvailable(spec, ingredients);
      if (spec.required) {
        if (!check.available) {
          canCookCore = false;
          missingRequired.push(spec);
        } else {
          consumedIngredients.push({
            name: check.item?.name || spec.name,
            quantityDisplay: spec.quantityDisplay,
            deductAmount: spec.deductAmount,
            unit: spec.unit,
            inventoryItemId: check.item?.id,
            currentQuantityLabel: check.item?.quantity,
          });
        }
      } else {
        if (check.available) {
          consumedIngredients.push({
            name: check.item?.name || spec.name,
            quantityDisplay: spec.quantityDisplay,
            deductAmount: spec.deductAmount,
            unit: spec.unit,
            inventoryItemId: check.item?.id,
            currentQuantityLabel: check.item?.quantity,
          });
        } else {
          missingOptional.push(spec);
        }
      }
    }

    // Check recent cooked history
    const recentMatches = cookedMeals.filter((m) => {
      const cookedTime = new Date(m.cookedAt || `${m.dateKey}T12:00:00`).getTime();
      return (m.recipeId === recipe.id || m.recipeName.toLowerCase() === recipe.name.toLowerCase()) && cookedTime >= cutoffMs;
    });

    let recentlyCookedDaysAgo: number | null = null;
    if (recentMatches.length > 0) {
      const latestMs = Math.max(
        ...recentMatches.map((m) => new Date(m.cookedAt || `${m.dateKey}T12:00:00`).getTime())
      );
      recentlyCookedDaysAgo = Math.max(0, Math.round((now.getTime() - latestMs) / (1000 * 60 * 60 * 24)));
    }

    let score = canCookCore ? 100 : 10;
    score -= missingRequired.length * 35;
    score -= missingOptional.length * 4;
    if (recentlyCookedDaysAgo !== null) {
      score -= 80; // Strongly deprioritize meals cooked within repetition window
    }
    if (prefs.mealSlot !== 'Any' && recipe.mealSlot === prefs.mealSlot) {
      score += 18;
    }
    if (prefs.cuisineStyle !== 'Any' && recipe.cuisineStyle === prefs.cuisineStyle) {
      score += 14;
    }
    if (prefs.maxBudget && recipe.estimatedCost <= prefs.maxBudget) {
      score += 10;
    } else if (prefs.maxBudget && recipe.estimatedCost > prefs.maxBudget) {
      score -= 12;
    }

    // Deterministic rotation offset so pressing "Suggest Another Meal" cycles smoothly
    score += ((recipe.id.charCodeAt(0) + rotationSeed * 7) % 13);

    return {
      recipe,
      canCookCore,
      consumedIngredients,
      missingRequired,
      missingOptional,
      score,
      recentlyCookedDaysAgo,
    };
  });

  // Sort cookable recipes first, then non-recently-cooked, then by score
  return evaluations.sort((a, b) => {
    if (a.canCookCore !== b.canCookCore) return a.canCookCore ? -1 : 1;
    const aRecent = a.recentlyCookedDaysAgo !== null ? 1 : 0;
    const bRecent = b.recentlyCookedDaysAgo !== null ? 1 : 0;
    if (aRecent !== bRecent) return aRecent - bRecent;
    return b.score - a.score;
  });
}

export function deductIngredientQuantity(currentQty: string, deductAmount: number, unit: string): string {
  const cleaned = currentQty.trim().replace(',', '.');
  const match = cleaned.match(/^(\d+(?:\.\d+)?)\s*(.*)$/);
  if (!match) {
    return currentQty;
  }
  const currentNum = Number(match[1]);
  const existingUnit = (match[2] || unit || '').trim();
  if (!Number.isFinite(currentNum) || deductAmount <= 0) {
    return currentQty;
  }

  // If unit is g/ml and deductAmount is g/ml, subtract directly
  const nextNum = Math.max(0, Number((currentNum - deductAmount).toFixed(2)));
  if (nextNum === 0) {
    return existingUnit ? `0 ${existingUnit}` : '0';
  }
  return existingUnit ? `${nextNum} ${existingUnit}` : `${nextNum}`;
}
