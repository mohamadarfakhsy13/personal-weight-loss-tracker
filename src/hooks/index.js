/**
 * Custom Hooks Index
 * 
 * Senior Pattern: Barrel Export
 * - Clean, organized imports
 * - Single source of truth for hook exports
 */

export { useCalorieStats } from './useCalorieStats';
export { useFoodLog } from './useFoodLog';
export { useExercise } from './useExercise';
export { useHabits } from './useHabits';
export { useProfile } from './useProfile';

// Re-export context hook for convenience
export { useApp } from '../context/AppContext';
