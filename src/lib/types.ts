
export interface Recipe {
  name: string;
  ingredients: string[];
  steps: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image?: {
    url: string;
    hint: string;
  };
}

export interface Meal {
  name: string;
  ingredients: string[];
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  age?: number;
  height?: number;
  weight?: number;
  goal?: 'emagrecer' | 'manter peso' | 'ganhar massa';
  caloriesTarget?: number;
  inventory: string[];
  savedStats: {
    foodSavedKg: number;
    sustainableDays: number;
    recipesGenerated: number;
    foodsRecognized: number;
  };
}
