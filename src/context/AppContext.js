/**
 * App Context
 * Global state management with persistence
 */

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { STORAGE_KEYS, DEFAULT_PLAN } from '../constants';
import { StorageService } from '../services';
import { generateId, getToday } from '../utils';

const AppContext = createContext(null);

/**
 * App Provider Component
 * Provides global state to the application
 */
export const AppProvider = ({ children }) => {
  const [userProfile, setUserProfileState] = useState(null);
  const [foodEntries, setFoodEntries] = useState([]);
  const [exerciseEntries, setExerciseEntries] = useState([]);
  const [habitEntries, setHabitEntries] = useState([]);
  const [weightEntries, setWeightEntries] = useState([]);
  const [dailyPlan, setDailyPlanState] = useState(DEFAULT_PLAN);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load data from storage on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setError(null);
        
        // Use StorageService for optimized loading with caching
        const data = await StorageService.getMultiple([
          STORAGE_KEYS.USER_PROFILE,
          STORAGE_KEYS.FOOD_LOG,
          STORAGE_KEYS.EXERCISE_LOG,
          STORAGE_KEYS.HABIT_LOG,
          STORAGE_KEYS.WEIGHT_LOG,
          STORAGE_KEYS.DAILY_PLAN,
        ]);

        if (data[STORAGE_KEYS.USER_PROFILE]) setUserProfileState(data[STORAGE_KEYS.USER_PROFILE]);
        if (data[STORAGE_KEYS.FOOD_LOG]) setFoodEntries(data[STORAGE_KEYS.FOOD_LOG]);
        if (data[STORAGE_KEYS.EXERCISE_LOG]) setExerciseEntries(data[STORAGE_KEYS.EXERCISE_LOG]);
        if (data[STORAGE_KEYS.HABIT_LOG]) setHabitEntries(data[STORAGE_KEYS.HABIT_LOG]);
        if (data[STORAGE_KEYS.WEIGHT_LOG]) setWeightEntries(data[STORAGE_KEYS.WEIGHT_LOG]);
        if (data[STORAGE_KEYS.DAILY_PLAN]) setDailyPlanState(data[STORAGE_KEYS.DAILY_PLAN]);
      } catch (err) {
        console.error('[AppContext] Error loading data:', err);
        setError('Failed to load data. Please restart the app.');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  // User Profile - Memoized with useCallback
  const setUserProfile = useCallback(async (profile) => {
    setUserProfileState(profile);
    await StorageService.set(STORAGE_KEYS.USER_PROFILE, profile);
  }, []);

  // Food Entry - Memoized operations
  const addFoodEntry = useCallback(async (entry) => {
    const newEntry = {
      ...entry,
      id: entry.id || generateId(),
      createdAt: new Date().toISOString(),
    };
    setFoodEntries(prev => {
      const updated = [...prev, newEntry];
      StorageService.set(STORAGE_KEYS.FOOD_LOG, updated);
      return updated;
    });
  }, []);

  const deleteFoodEntry = useCallback(async (id) => {
    setFoodEntries(prev => {
      const updated = prev.filter(e => e.id !== id);
      StorageService.set(STORAGE_KEYS.FOOD_LOG, updated);
      return updated;
    });
  }, []);

  // Exercise Entry - Memoized operations
  const addExerciseEntry = useCallback(async (entry) => {
    const newEntry = {
      ...entry,
      id: entry.id || generateId(),
      createdAt: new Date().toISOString(),
    };
    setExerciseEntries(prev => {
      const updated = [...prev, newEntry];
      StorageService.set(STORAGE_KEYS.EXERCISE_LOG, updated);
      return updated;
    });
  }, []);

  const deleteExerciseEntry = useCallback(async (id) => {
    setExerciseEntries(prev => {
      const updated = prev.filter(e => e.id !== id);
      StorageService.set(STORAGE_KEYS.EXERCISE_LOG, updated);
      return updated;
    });
  }, []);

  // Habit Entry - Memoized operation
  const updateHabits = useCallback(async (date, habits) => {
    setHabitEntries(prev => {
      const existingIndex = prev.findIndex(e => e.date === date);
      let updated;
      
      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], habits };
      } else {
        const newEntry = {
          id: generateId(),
          date,
          habits,
          createdAt: new Date().toISOString(),
        };
        updated = [...prev, newEntry];
      }
      
      StorageService.set(STORAGE_KEYS.HABIT_LOG, updated);
      return updated;
    });
  }, []);

  // Weight Entry - Memoized operation
  const addWeightEntry = useCallback(async (weight) => {
    const today = getToday();
    
    setWeightEntries(prev => {
      const existingIndex = prev.findIndex(e => e.date === today);
      let updated;

      if (existingIndex >= 0) {
        updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], weight };
      } else {
        const newEntry = {
          id: generateId(),
          date: today,
          weight,
          createdAt: new Date().toISOString(),
        };
        updated = [...prev, newEntry];
      }
      
      StorageService.set(STORAGE_KEYS.WEIGHT_LOG, updated);
      return updated;
    });
  }, []);

  // Daily Plan - Memoized operation
  const setDailyPlan = useCallback(async (plan) => {
    setDailyPlanState(plan);
    await StorageService.set(STORAGE_KEYS.DAILY_PLAN, plan);
  }, []);

  // Memoized context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({
    userProfile,
    setUserProfile,
    foodEntries,
    addFoodEntry,
    deleteFoodEntry,
    exerciseEntries,
    addExerciseEntry,
    deleteExerciseEntry,
    habitEntries,
    updateHabits,
    weightEntries,
    addWeightEntry,
    dailyPlan,
    setDailyPlan,
    isLoading,
    error,
  }), [
    userProfile,
    setUserProfile,
    foodEntries,
    addFoodEntry,
    deleteFoodEntry,
    exerciseEntries,
    addExerciseEntry,
    deleteExerciseEntry,
    habitEntries,
    updateHabits,
    weightEntries,
    addWeightEntry,
    dailyPlan,
    setDailyPlan,
    isLoading,
    error,
  ]);

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

/**
 * Hook to access App Context
 * Must be used within AppProvider
 * @returns {Object} App context value
 */
export function useApp() {
  if (typeof useContext !== 'function') {
    console.error('[useApp] useContext is not a function', typeof useContext);
    throw new Error('useContext is not available');
  }
  
  const context = useContext(AppContext);
  
  if (context === null || context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  
  return context;
}
