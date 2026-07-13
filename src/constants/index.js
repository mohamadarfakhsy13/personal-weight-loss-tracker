export const COLORS = {
  primary: '#4CAF50',
  secondary: '#2196F3',
  accent: '#FF9800',
  danger: '#F44336',
  success: '#4CAF50',
  warning: '#FFC107',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  text: '#212121',
  textLight: '#757575',
  border: '#E0E0E0',
};

export const MEAL_TYPES = [
  { key: 'breakfast', label: 'Breakfast', icon: '🍳' },
  { key: 'lunch', label: 'Lunch', icon: '🥗' },
  { key: 'dinner', label: 'Dinner', icon: '🍽️' },
  { key: 'snack', label: 'Snack', icon: '🍎' },
  { key: 'drink', label: 'Drink', icon: '🥤' },
  { key: 'dessert', label: 'Dessert', icon: '🍰' },
];

export const EXERCISE_TYPES = [
  { key: 'walk', label: 'Walk', icon: '🚶', caloriesPerMinute: 4 },
  { key: 'brisk_walk', label: 'Brisk Walk', icon: '🚶‍♂️', caloriesPerMinute: 5 },
  { key: 'run', label: 'Run', icon: '🏃', caloriesPerMinute: 10 },
  { key: 'kettlebell', label: 'Kettlebell', icon: '🏋️', caloriesPerMinute: 12 },
  { key: 'strength', label: 'Strength', icon: '💪', caloriesPerMinute: 8 },
  { key: 'cycling', label: 'Cycling', icon: '🚴', caloriesPerMinute: 8 },
  { key: 'swimming', label: 'Swimming', icon: '🏊', caloriesPerMinute: 9 },
  { key: 'hiit', label: 'HIIT', icon: '🔥', caloriesPerMinute: 14 },
  { key: 'yoga', label: 'Yoga', icon: '🧘', caloriesPerMinute: 3 },
];

export const ACTIVITY_LEVELS = [
  { key: 'sedentary', label: 'Sedentary (little or no exercise)', multiplier: 1.2 },
  { key: 'light', label: 'Lightly Active (1-3 days/week)', multiplier: 1.375 },
  { key: 'moderate', label: 'Moderately Active (3-5 days/week)', multiplier: 1.55 },
  { key: 'active', label: 'Very Active (6-7 days/week)', multiplier: 1.725 },
  { key: 'very_active', label: 'Extra Active (very hard exercise)', multiplier: 1.9 },
];

export const HABITS = [
  { key: 'water', label: 'Drank 8 glasses of water', icon: '💧' },
  { key: 'protein', label: 'Had enough protein', icon: '🥩' },
  { key: 'fruits', label: 'Ate fruits', icon: '🍎' },
  { key: 'vegetables', label: 'Ate vegetables', icon: '🥬' },
  { key: 'exercise', label: 'Did exercise', icon: '🏃' },
  { key: 'noSugaryDrinks', label: 'No sugary drinks', icon: '🚫' },
  { key: 'noSupper', label: 'No supper', icon: '🌙' },
  { key: 'fasting', label: 'Completed fasting window', icon: '⏰' },
  { key: 'weighIn', label: 'Weighed in', icon: '⚖️' },
];

export const DEFAULT_PLAN = {
  weekdayCalorieLimit: 1300,
  weekendCalorieLimit: 1500,
  weekdayExercise: ['kettlebell'],
  weekendExercise: ['walk'],
  waterGoal: 8,
  intermittentFasting: true,
  fastingWindow: '16:8',
  lastMealTime: '19:00',
  sleepGoal: 8,
};

export const STORAGE_KEYS = {
  USER_PROFILE: '@user_profile',
  FOOD_LOG: '@food_log',
  EXERCISE_LOG: '@exercise_log',
  HABIT_LOG: '@habit_log',
  WEIGHT_LOG: '@weight_log',
  DAILY_PLAN: '@daily_plan',
};
