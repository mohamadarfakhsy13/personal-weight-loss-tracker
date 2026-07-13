/**
 * Common Components Index
 * 
 * Senior Pattern: Barrel Export
 * - Clean, organized imports
 * - Single source of truth for component exports
 */

export { default as ErrorBoundary } from './ErrorBoundary';
export { default as Loading, LoadingScreen, LoadingInline } from './Loading';
export { default as EmptyState, EmptyFoodLog, EmptyExercise, EmptyHabits, EmptyReports } from './EmptyState';
export { default as Card, StatCard, SectionCard } from './Card';
export { default as ProgressRing, CalorieRing, HabitRing } from './ProgressRing';
