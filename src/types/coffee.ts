export type CoffeeCategory = 'all' | 'espresso' | 'milk' | 'iced' | 'specialty';

export interface PreparationStep {
  step: number;
  title: string;
  description: string;
  parameter?: string;
}

export interface CoffeeComposition {
  espresso: number;
  steamedMilk?: number;
  milkFoam?: number;
  hotWater?: number;
  chocolate?: number;
  iceCream?: number;
  coldWater?: number;
  coldMilk?: number;
}

export interface CoffeeItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'espresso' | 'milk' | 'iced' | 'specialty';
  description: string;
  longDescription: string;
  image: string;
  priceTND: number; // Demo price in TND
  prepTime: string;
  caffeineMg: number;
  temperature: string;
  ratio: string;
  flavorNotes: string[];
  ingredients: string[];
  composition: CoffeeComposition;
  preparationSteps: PreparationStep[];
  originRecommendation: string;
}

export interface StoryScene {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  sensoryNotes: string[];
  parameters: { label: string; value: string }[];
  image: string;
}
