export interface Nutrition {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface SelectableItem {
  name: string;
  kcal: number;
  badge: string;
  category: string; // 'rice' | 'soup' | 'side' | 'dessert' | 'etc'
}

export interface Meal {
  id: string;
  schoolName: string;
  date: Date;
  dateKey: string;      // "YYYYMMDD"
  dayOfWeek: string;    // "월" | "화" | "수" | "목" | "금"
  mealType: '중식' | '석식';
  title: string;
  dishes: string;       // Comma-separated dishes
  totalCalories: number;
  nutrition: Nutrition;
  allergens: string[];
  selectableItems?: SelectableItem[];
}
