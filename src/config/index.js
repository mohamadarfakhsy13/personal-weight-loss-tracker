/**
 * Application Configuration
 * Centralized configuration management for different environments
 */

const ENV = {
  development: {
    enableLogging: true,
    enablePerformanceMonitoring: true,
    storagePrefix: '@dev_',
    apiTimeout: 10000,
  },
  production: {
    enableLogging: false,
    enablePerformanceMonitoring: false,
    storagePrefix: '@prod_',
    apiTimeout: 30000,
  },
};

const currentEnv = __DEV__ ? 'development' : 'production';

export const Config = {
  ...ENV[currentEnv],
  
  // App Info
  APP_NAME: 'Weight Loss Tracker',
  APP_VERSION: '1.0.0',
  
  // Feature Flags
  features: {
    enablePhotoUpload: true,
    enableCloudSync: false,
    enableNotifications: false,
    enableDarkMode: true,
  },
  
  // Nutrition Defaults
  nutrition: {
    defaultWeekdayCalories: 1300,
    defaultWeekendCalories: 1500,
    caloriesPerKgFat: 7700,
    waterGlassesGoal: 8,
  },
  
  // Validation Rules
  validation: {
    minWeight: 30,
    maxWeight: 300,
    minHeight: 100,
    maxHeight: 250,
    minAge: 13,
    maxAge: 120,
    maxCaloriesPerMeal: 5000,
    maxExerciseMinutes: 480,
  },
};

export default Config;
