/**
 * useCalorieStats Hook
 * Computes calorie statistics with memoization for performance
 * 
 * Senior Pattern: Custom Hook with Memoization
 * - Encapsulates complex calculation logic
 * - Prevents unnecessary recalculations
 * - Clean separation of concerns
 */

import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CalorieService } from '../services';
import { getToday, isWeekend } from '../utils';

/**
 * Hook for computing daily calorie statistics
 * @param {string} date - Date to compute stats for (defaults to today)
 * @returns {Object} Calorie statistics
 */
export const useCalorieStats = (date = getToday()) => {
  const { foodEntries, exerciseEntries, habitEntries, dailyPlan } = useApp();

  const stats = useMemo(() => {
    // Filter entries for the specified date
    const dayFood = foodEntries.filter(f => f.date === date);
    const dayExercise = exerciseEntries.filter(e => e.date === date);
    const dayHabit = habitEntries.find(h => h.date === date);

    // Calculate calorie values
    const target = CalorieService.getCalorieTarget(dailyPlan, date);
    const eaten = CalorieService.calculateTotalCalories(dayFood);
    const burned = CalorieService.calculateCaloriesBurned(dayExercise);

    // Calculate balance
    const balance = CalorieService.calculateCalorieBalance({ target, eaten, burned });

    // Calculate exercise totals
    const exerciseMinutes = dayExercise.reduce((sum, e) => sum + e.duration, 0);

    // Calculate habits
    const habits = dayHabit?.habits || {};
    const habitsCompleted = Object.values(habits).filter(Boolean).length;
    const totalHabits = 9;
    const habitProgress = totalHabits > 0 ? (habitsCompleted / totalHabits) * 100 : 0;

    return {
      date,
      isWeekend: isWeekend(date),
      
      // Calorie data
      ...balance,
      
      // Entries counts
      mealCount: dayFood.length,
      exerciseCount: dayExercise.length,
      
      // Exercise data
      exerciseMinutes,
      
      // Habits data
      habitsCompleted,
      totalHabits,
      habitProgress,
      habits,
      
      // Status indicators
      status: balance.isExcellent ? 'excellent' : balance.isOnTrack ? 'good' : 'warning',
    };
  }, [foodEntries, exerciseEntries, habitEntries, dailyPlan, date]);

  return stats;
};

export default useCalorieStats;
