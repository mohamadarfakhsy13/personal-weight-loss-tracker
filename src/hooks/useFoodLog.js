/**
 * useFoodLog Hook
 * Manages food entries with CRUD operations and validation
 * 
 * Senior Pattern: Custom Hook for Data Management
 * - Encapsulates all food-related state operations
 * - Provides validation before mutations
 * - Memoized computed values
 */

import { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ValidationService } from '../services';
import { getToday, generateId } from '../utils';

/**
 * Hook for managing food log entries
 * @param {string} date - Date to filter entries (defaults to today)
 * @returns {Object} Food log data and operations
 */
export const useFoodLog = (date = getToday()) => {
  const { foodEntries, addFoodEntry, deleteFoodEntry } = useApp();

  // Filter entries for the specified date
  const todayEntries = useMemo(() => 
    foodEntries.filter(entry => entry.date === date),
    [foodEntries, date]
  );

  // Group entries by meal type
  const entriesByMeal = useMemo(() => {
    const grouped = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snacks: [],
      drinks: [],
      dessert: [],
    };

    todayEntries.forEach(entry => {
      const mealType = entry.mealType || 'snacks';
      if (grouped[mealType]) {
        grouped[mealType].push(entry);
      }
    });

    return grouped;
  }, [todayEntries]);

  // Calculate total calories
  const totalCalories = useMemo(() => 
    todayEntries.reduce((sum, entry) => sum + (entry.calories || 0), 0),
    [todayEntries]
  );

  // Calculate calories by meal
  const caloriesByMeal = useMemo(() => {
    const calories = {};
    Object.keys(entriesByMeal).forEach(mealType => {
      calories[mealType] = entriesByMeal[mealType].reduce(
        (sum, entry) => sum + (entry.calories || 0), 0
      );
    });
    return calories;
  }, [entriesByMeal]);

  // Add entry with validation
  const addEntry = useCallback(async (entryData) => {
    const sanitizedData = {
      ...entryData,
      name: ValidationService.sanitizeString(entryData.name),
      calories: ValidationService.parseNumber(entryData.calories),
    };

    const validation = ValidationService.validateFoodEntry(sanitizedData);
    
    if (!validation.isValid) {
      return { success: false, errors: validation.errors };
    }

    const entry = {
      id: generateId(),
      date,
      timestamp: new Date().toISOString(),
      ...sanitizedData,
    };

    await addFoodEntry(entry);
    return { success: true, entry };
  }, [addFoodEntry, date]);

  // Delete entry
  const deleteEntry = useCallback(async (entryId) => {
    await deleteFoodEntry(entryId);
    return { success: true };
  }, [deleteFoodEntry]);

  // Get meal statistics
  const getMealStats = useCallback((mealType) => {
    const entries = entriesByMeal[mealType] || [];
    return {
      count: entries.length,
      calories: entries.reduce((sum, e) => sum + (e.calories || 0), 0),
      entries,
    };
  }, [entriesByMeal]);

  return {
    // Data
    entries: todayEntries,
    entriesByMeal,
    totalCalories,
    caloriesByMeal,
    
    // Operations
    addEntry,
    deleteEntry,
    getMealStats,
    
    // Metadata
    date,
    entryCount: todayEntries.length,
    isEmpty: todayEntries.length === 0,
  };
};

export default useFoodLog;
