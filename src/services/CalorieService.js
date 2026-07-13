/**
 * Calorie Service
 * Business logic for calorie and nutrition calculations
 * 
 * Senior Pattern: Domain Service
 * - Encapsulates complex business logic
 * - Pure functions for testability
 * - Single Responsibility Principle
 */

import { Config } from '../config';

/**
 * Activity level multipliers for TDEE calculation
 */
const ACTIVITY_MULTIPLIERS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

/**
 * Calculate Basal Metabolic Rate using Mifflin-St Jeor Equation
 * @param {Object} params - User parameters
 * @param {number} params.weight - Weight in kg
 * @param {number} params.height - Height in cm
 * @param {number} params.age - Age in years
 * @param {string} params.gender - 'male' | 'female'
 * @returns {number} BMR in calories
 */
export const calculateBMR = ({ weight, height, age, gender }) => {
  const baseBMR = 10 * weight + 6.25 * height - 5 * age;
  return gender === 'male' ? baseBMR + 5 : baseBMR - 161;
};

/**
 * Calculate Total Daily Energy Expenditure
 * @param {Object} profile - User profile
 * @returns {number} TDEE in calories
 */
export const calculateTDEE = (profile) => {
  const bmr = calculateBMR(profile);
  const multiplier = ACTIVITY_MULTIPLIERS[profile.activityLevel] || 1.2;
  return Math.round(bmr * multiplier);
};

/**
 * Calculate daily calorie target based on day and plan
 * @param {Object} plan - Daily plan configuration
 * @param {string} date - Date string (YYYY-MM-DD)
 * @returns {number} Calorie target
 */
export const getCalorieTarget = (plan, date) => {
  const day = new Date(date).getDay();
  const isWeekend = day === 0 || day === 6;
  return isWeekend ? plan.weekendCalorieLimit : plan.weekdayCalorieLimit;
};

/**
 * Calculate calories from food entries
 * @param {Array} entries - Food entries
 * @returns {number} Total calories
 */
export const calculateTotalCalories = (entries) => {
  return entries.reduce((sum, entry) => sum + (entry.calories || 0), 0);
};

/**
 * Calculate calories burned from exercise
 * @param {Array} entries - Exercise entries
 * @returns {number} Total calories burned
 */
export const calculateCaloriesBurned = (entries) => {
  return entries.reduce((sum, entry) => sum + (entry.caloriesBurned || 0), 0);
};

/**
 * Calculate calorie deficit/surplus
 * @param {Object} params - Calculation parameters
 * @returns {Object} Calorie breakdown
 */
export const calculateCalorieBalance = ({ target, eaten, burned }) => {
  const netCalories = eaten - burned;
  const remaining = target - netCalories;
  const deficit = target - eaten + burned;
  
  return {
    target,
    eaten,
    burned,
    netCalories,
    remaining,
    deficit,
    isOnTrack: deficit >= 0,
    isExcellent: deficit >= 300,
  };
};

/**
 * Estimate weight loss based on calorie deficit
 * @param {number} avgDailyDeficit - Average daily calorie deficit
 * @param {number} days - Number of days
 * @returns {Object} Weight loss estimates
 */
export const estimateWeightLoss = (avgDailyDeficit, days = 7) => {
  const totalDeficit = avgDailyDeficit * days;
  const kgLost = totalDeficit / Config.nutrition.caloriesPerKgFat;
  
  return {
    totalDeficit,
    kgLost: Math.max(0, kgLost),
    kgLostFormatted: kgLost.toFixed(2),
    weeklyProjection: (avgDailyDeficit * 7) / Config.nutrition.caloriesPerKgFat,
    monthlyProjection: (avgDailyDeficit * 30) / Config.nutrition.caloriesPerKgFat,
  };
};

/**
 * Get recommended calorie intake for weight loss
 * @param {Object} profile - User profile
 * @param {string} goal - 'aggressive' | 'moderate' | 'slow'
 * @returns {Object} Recommended calories
 */
export const getRecommendedCalories = (profile, goal = 'moderate') => {
  const tdee = calculateTDEE(profile);
  
  const deficits = {
    aggressive: 750, // ~0.68 kg/week
    moderate: 500,   // ~0.45 kg/week
    slow: 250,       // ~0.23 kg/week
  };
  
  const deficit = deficits[goal] || 500;
  const recommended = Math.max(1200, tdee - deficit); // Never below 1200
  
  return {
    tdee,
    deficit,
    recommended,
    expectedWeeklyLoss: (deficit * 7) / Config.nutrition.caloriesPerKgFat,
  };
};

/**
 * Calculate macronutrient targets
 * @param {number} calories - Daily calorie target
 * @param {string} goal - 'weight_loss' | 'maintenance' | 'muscle_gain'
 * @returns {Object} Macro targets in grams
 */
export const calculateMacros = (calories, goal = 'weight_loss') => {
  const ratios = {
    weight_loss: { protein: 0.30, carbs: 0.35, fat: 0.35 },
    maintenance: { protein: 0.25, carbs: 0.45, fat: 0.30 },
    muscle_gain: { protein: 0.35, carbs: 0.45, fat: 0.20 },
  };
  
  const ratio = ratios[goal] || ratios.weight_loss;
  
  return {
    protein: Math.round((calories * ratio.protein) / 4), // 4 cal/g
    carbs: Math.round((calories * ratio.carbs) / 4),     // 4 cal/g
    fat: Math.round((calories * ratio.fat) / 9),         // 9 cal/g
  };
};

export const CalorieService = {
  calculateBMR,
  calculateTDEE,
  getCalorieTarget,
  calculateTotalCalories,
  calculateCaloriesBurned,
  calculateCalorieBalance,
  estimateWeightLoss,
  getRecommendedCalories,
  calculateMacros,
};

export default CalorieService;
