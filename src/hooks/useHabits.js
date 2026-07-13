/**
 * useHabits Hook
 * Manages daily habit tracking with streak calculations
 * 
 * Senior Pattern: Custom Hook with Streak Logic
 * - Encapsulates habit-related operations
 * - Calculates streaks and progress
 * - Provides motivation insights
 */

import { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { getToday } from '../utils';
import { HABITS } from '../constants';

/**
 * Hook for managing daily habit tracking
 * @param {string} date - Date to manage habits for (defaults to today)
 * @returns {Object} Habits data and operations
 */
export const useHabits = (date = getToday()) => {
  const { habitEntries, updateHabits } = useApp();

  // Get today's habit entry
  const todayEntry = useMemo(() => 
    habitEntries.find(entry => entry.date === date),
    [habitEntries, date]
  );

  // Get current habits state
  const habits = useMemo(() => todayEntry?.habits || {}, [todayEntry]);

  // Calculate completion status for each habit
  const habitStatus = useMemo(() => {
    return HABITS.map(habit => ({
      ...habit,
      completed: habits[habit.id] || false,
    }));
  }, [habits]);

  // Calculate overall progress
  const progress = useMemo(() => {
    const completed = Object.values(habits).filter(Boolean).length;
    const total = HABITS.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      completed,
      total,
      percentage,
      remaining: total - completed,
      isComplete: completed === total,
    };
  }, [habits]);

  // Calculate streaks for each habit
  const streaks = useMemo(() => {
    const today = new Date(date);
    const result = {};

    HABITS.forEach(habit => {
      let streak = 0;
      const checkDate = new Date(today);
      
      // Check backwards from today
      for (let i = 0; i < 365; i++) {
        const dateStr = checkDate.toISOString().split('T')[0];
        const entry = habitEntries.find(e => e.date === dateStr);
        
        if (entry?.habits?.[habit.id]) {
          streak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      }
      
      result[habit.id] = streak;
    });

    return result;
  }, [habitEntries, date]);

  // Calculate longest streaks
  const longestStreaks = useMemo(() => {
    const result = {};

    HABITS.forEach(habit => {
      let maxStreak = 0;
      let currentStreak = 0;
      
      // Sort entries by date
      const sortedEntries = [...habitEntries].sort((a, b) => 
        new Date(a.date) - new Date(b.date)
      );
      
      sortedEntries.forEach(entry => {
        if (entry.habits?.[habit.id]) {
          currentStreak++;
          maxStreak = Math.max(maxStreak, currentStreak);
        } else {
          currentStreak = 0;
        }
      });
      
      result[habit.id] = maxStreak;
    });

    return result;
  }, [habitEntries]);

  // Toggle a specific habit
  const toggleHabit = useCallback(async (habitId) => {
    const newHabits = {
      ...habits,
      [habitId]: !habits[habitId],
    };
    await updateHabits(date, newHabits);
    return { success: true, habits: newHabits };
  }, [habits, updateHabits, date]);

  // Set multiple habits at once
  const setHabits = useCallback(async (newHabits) => {
    const mergedHabits = { ...habits, ...newHabits };
    await updateHabits(date, mergedHabits);
    return { success: true, habits: mergedHabits };
  }, [habits, updateHabits, date]);

  // Reset all habits for the day
  const resetHabits = useCallback(async () => {
    const resetState = {};
    HABITS.forEach(habit => {
      resetState[habit.id] = false;
    });
    await updateHabits(date, resetState);
    return { success: true };
  }, [updateHabits, date]);

  // Get motivation message based on progress
  const motivationMessage = useMemo(() => {
    const { percentage, isComplete, completed, total } = progress;
    
    if (isComplete) {
      return {
        emoji: '🎉',
        title: 'Perfect Day!',
        message: 'You completed all your habits today!',
      };
    }
    
    if (percentage >= 75) {
      return {
        emoji: '🔥',
        title: 'Almost There!',
        message: `Just ${total - completed} more to go!`,
      };
    }
    
    if (percentage >= 50) {
      return {
        emoji: '💪',
        title: 'Halfway There!',
        message: 'Keep up the momentum!',
      };
    }
    
    if (percentage > 0) {
      return {
        emoji: '🌱',
        title: 'Good Start!',
        message: 'Every habit counts!',
      };
    }
    
    return {
      emoji: '⭐',
      title: 'New Day, New Habits!',
      message: 'Start checking off your habits!',
    };
  }, [progress]);

  // Weekly habit completion rate
  const weeklyRate = useMemo(() => {
    const today = new Date(date);
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - 6); // Last 7 days
    
    let totalCompleted = 0;
    let totalPossible = 0;
    
    for (let i = 0; i < 7; i++) {
      const checkDate = new Date(weekStart);
      checkDate.setDate(weekStart.getDate() + i);
      const dateStr = checkDate.toISOString().split('T')[0];
      
      if (dateStr <= date) {
        const entry = habitEntries.find(e => e.date === dateStr);
        const completed = entry ? Object.values(entry.habits || {}).filter(Boolean).length : 0;
        totalCompleted += completed;
        totalPossible += HABITS.length;
      }
    }
    
    return totalPossible > 0 
      ? Math.round((totalCompleted / totalPossible) * 100)
      : 0;
  }, [habitEntries, date]);

  return {
    // Data
    habits,
    habitStatus,
    progress,
    streaks,
    longestStreaks,
    motivationMessage,
    weeklyRate,
    
    // Operations
    toggleHabit,
    setHabits,
    resetHabits,
    
    // Reference data
    availableHabits: HABITS,
    
    // Metadata
    date,
  };
};

export default useHabits;
