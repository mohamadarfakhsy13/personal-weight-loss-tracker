/**
 * Validation Service
 * Centralized validation logic with consistent error messaging
 * 
 * Senior Pattern: Validation Layer
 * - Reusable validation rules
 * - Consistent error messages
 * - Easy to test and maintain
 */

import { Config } from '../config';

const { validation: rules } = Config;

/**
 * Validation result type
 * @typedef {Object} ValidationResult
 * @property {boolean} isValid - Whether validation passed
 * @property {string[]} errors - Array of error messages
 */

/**
 * Create a validation result
 * @param {boolean} isValid 
 * @param {string[]} errors 
 * @returns {ValidationResult}
 */
const createResult = (isValid, errors = []) => ({ isValid, errors });

/**
 * Validate a single field
 * @param {*} value - Value to validate
 * @param {Object} rules - Validation rules
 * @returns {ValidationResult}
 */
export const validateField = (value, fieldRules) => {
  const errors = [];

  if (fieldRules.required && (value === null || value === undefined || value === '')) {
    errors.push(fieldRules.requiredMessage || 'This field is required');
  }

  if (fieldRules.min !== undefined && value < fieldRules.min) {
    errors.push(fieldRules.minMessage || `Value must be at least ${fieldRules.min}`);
  }

  if (fieldRules.max !== undefined && value > fieldRules.max) {
    errors.push(fieldRules.maxMessage || `Value must be at most ${fieldRules.max}`);
  }

  if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
    errors.push(fieldRules.patternMessage || 'Invalid format');
  }

  if (fieldRules.custom && !fieldRules.custom(value)) {
    errors.push(fieldRules.customMessage || 'Validation failed');
  }

  return createResult(errors.length === 0, errors);
};

/**
 * Validate user profile data
 * @param {Object} profile - Profile data
 * @returns {ValidationResult}
 */
export const validateProfile = (profile) => {
  const errors = [];

  // Weight validation
  if (!profile.weight) {
    errors.push('Weight is required');
  } else if (profile.weight < rules.minWeight || profile.weight > rules.maxWeight) {
    errors.push(`Weight must be between ${rules.minWeight} and ${rules.maxWeight} kg`);
  }

  // Height validation
  if (!profile.height) {
    errors.push('Height is required');
  } else if (profile.height < rules.minHeight || profile.height > rules.maxHeight) {
    errors.push(`Height must be between ${rules.minHeight} and ${rules.maxHeight} cm`);
  }

  // Age validation
  if (!profile.age) {
    errors.push('Age is required');
  } else if (profile.age < rules.minAge || profile.age > rules.maxAge) {
    errors.push(`Age must be between ${rules.minAge} and ${rules.maxAge} years`);
  }

  // Gender validation
  if (!['male', 'female', 'other'].includes(profile.gender)) {
    errors.push('Please select a valid gender');
  }

  // Activity level validation
  const validActivityLevels = ['sedentary', 'light', 'moderate', 'active', 'very_active'];
  if (!validActivityLevels.includes(profile.activityLevel)) {
    errors.push('Please select a valid activity level');
  }

  return createResult(errors.length === 0, errors);
};

/**
 * Validate food entry data
 * @param {Object} entry - Food entry data
 * @returns {ValidationResult}
 */
export const validateFoodEntry = (entry) => {
  const errors = [];

  if (!entry.name || entry.name.trim().length === 0) {
    errors.push('Food name is required');
  } else if (entry.name.length > 100) {
    errors.push('Food name must be less than 100 characters');
  }

  if (!entry.calories && entry.calories !== 0) {
    errors.push('Calories is required');
  } else if (entry.calories < 0) {
    errors.push('Calories cannot be negative');
  } else if (entry.calories > rules.maxCaloriesPerMeal) {
    errors.push(`Calories must be less than ${rules.maxCaloriesPerMeal}`);
  }

  if (entry.quantity !== undefined && entry.quantity <= 0) {
    errors.push('Quantity must be greater than 0');
  }

  return createResult(errors.length === 0, errors);
};

/**
 * Validate exercise entry data
 * @param {Object} entry - Exercise entry data
 * @returns {ValidationResult}
 */
export const validateExerciseEntry = (entry) => {
  const errors = [];

  const validTypes = [
    'walk', 'brisk_walk', 'run', 'kettlebell', 'strength',
    'cycling', 'swimming', 'hiit', 'yoga'
  ];

  if (!validTypes.includes(entry.type)) {
    errors.push('Please select a valid exercise type');
  }

  if (!entry.duration) {
    errors.push('Duration is required');
  } else if (entry.duration <= 0) {
    errors.push('Duration must be greater than 0');
  } else if (entry.duration > rules.maxExerciseMinutes) {
    errors.push(`Duration must be less than ${rules.maxExerciseMinutes} minutes`);
  }

  return createResult(errors.length === 0, errors);
};

/**
 * Validate daily plan data
 * @param {Object} plan - Daily plan data
 * @returns {ValidationResult}
 */
export const validateDailyPlan = (plan) => {
  const errors = [];

  if (plan.weekdayCalorieLimit < 1000) {
    errors.push('Weekday calorie limit should be at least 1000');
  }

  if (plan.weekendCalorieLimit < 1000) {
    errors.push('Weekend calorie limit should be at least 1000');
  }

  if (plan.waterGoal < 1 || plan.waterGoal > 20) {
    errors.push('Water goal should be between 1 and 20 glasses');
  }

  return createResult(errors.length === 0, errors);
};

/**
 * Sanitize string input
 * @param {string} value - Input value
 * @returns {string} Sanitized value
 */
export const sanitizeString = (value) => {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[<>]/g, '');
};

/**
 * Parse numeric input safely
 * @param {*} value - Input value
 * @param {number} defaultValue - Default if parsing fails
 * @returns {number}
 */
export const parseNumber = (value, defaultValue = 0) => {
  const parsed = parseFloat(value);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const ValidationService = {
  validateField,
  validateProfile,
  validateFoodEntry,
  validateExerciseEntry,
  validateDailyPlan,
  sanitizeString,
  parseNumber,
};

export default ValidationService;
