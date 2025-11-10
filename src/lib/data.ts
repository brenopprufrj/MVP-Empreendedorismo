
import type { User } from '@/lib/types';

export const mockUser: User = {
  id: 'mock-user-123',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  age: 30,
  height: 180,
  weight: 75,
  goal: 'manter peso',
  caloriesTarget: 2200,
  inventory: ['ovo', 'leite', 'banana', 'pão integral', 'peito de frango', 'espinafre'],
  savedStats: {
    foodSavedKg: 1.2,
    sustainableDays: 5,
    recipesGenerated: 8,
    foodsRecognized: 25,
  },
};

export const mockedScanResult = [
  'tomate',
  'queijo mussarela',
  'manjericão fresco',
  'cebola',
  'alho',
  'macarrão',
];
