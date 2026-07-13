/**
 * useExercise Hook
 * Manages exercise entries with calorie burn calculations
 * 
 * Senior Pattern: Custom Hook with Domain Logic
 * - Encapsulates exercise-related operations
 * - Integrates calorie burn calculations
 * - Provides computed statistics
 */

import { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { ValidationService } from '../services';
import { getToday, generateId } from '../utils';
import { EXERCISE_TYPES } from '../constants';

/**
 * Hook for managing exercise entries
 * @param {string} date - Date to filter entries (defaults to today)
 * @returns {Object} Exercise data and operations
 */
export const useExercise = (date = getToday()) => {
  const { exerciseEntries, addExerciseEntry, deleteExerciseEntry } = useApp();

  // Filter entries for the specified date
  const todayEntries = useMemo(() => 
    exerciseEntries.filter(entry => entry.date === date),
    [exerciseEntries, date]
  );

  // Calculate total minutes
  const totalMinutes = useMemo(() => 
    todayEntries.reduce((sum, entry) => sum + (entry.duration || 0), 0),
    [todayEntries]
  );

  // Calculate total calories burned
  const totalCaloriesBurned = useMemo(() => 
    todayEntries.reduce((sum, entry) => sum + (entry.caloriesBurned || 0), 0),
    [todayEntries]
  );

  // Group entries by exercise type
  const entriesByType = useMemo(() => {
    const grouped = {};
    todayEntries.forEach(entry => {
      if (!grouped[entry.type]) {
        grouped[entry.type] = [];
      }
      grouped[entry.type].push(entry);
    });
    return grouped;
  }, [todayEntries]);

  // Calculate calories burned for a given exercise
  const calculateCaloriesBurned = useCallback((type, duration, weight = 70) => {
    const exerciseType = EXERCISE_TYPES.find(e => e.id === type);
    if (!exerciseType) return 0;
    
    // Adjust for user weight (base calculation is for 70kg)
    const weightFactor = weight / 70;
    return Math.round(exerciseType.caloriesPerMinute * duration * weightFactor);
  }, []);

  // Add entry with validation and calorie calculation
  const addEntry = useCallback(async (entryData, userWeight = 70) => {
    const validation = ValidationService.validateExerciseEntry(entryData);
    
    if (!validation.isValid) {
      return { success: false, errors: validation.errors };
    }

    const caloriesBurned = calculateCaloriesBurned(
      entryData.type, 
      entryData.duration,
      userWeight
    );

    const exerciseType = EXERCISE_TYPES.find(e => e.id === entryData.type);

    const entry = {
      id: generateId(),
      date,
      timestamp: new Date().toISOString(),
      type: entryData.type,
      name: exerciseType?.name || entryData.type,
      duration: ValidationService.parseNumber(entryData.duration),
      caloriesBurned,
      intensity: entryData.intensity || 'moderate',
      notes: entryData.notes || '',
    };

    await addExerciseEntry(entry);
    return { success: true, entry };
  }, [addExerciseEntry, date, calculateCaloriesBurned]);

  // Delete entry
  const deleteEntry = useCallback(async (entryId) => {
    await deleteExerciseEntry(entryId);
    return { success: true };
  }, [deleteExerciseEntry]);

  // Get stats for a specific exercise type
  const getTypeStats = useCallback((type) => {
    const entries = entriesByType[type] || [];
    return {
      count: entries.length,
      totalMinutes: entries.reduce((sum, e) => sum + (e.duration || 0), 0),
      totalCalories: entries.reduce((sum, e) => sum + (e.caloriesBurned || 0), 0),
      entries,
    };
  }, [entriesByType]);

  // Weekly summary
  const weeklyStats = useMemo(() => {
    const today = new Date(date);
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay());
    
    const weekEntries = exerciseEntries.filter(entry => {
      const entryDate = new Date(entry.date);
      return entryDate >= weekStart && entryDate <= today;
    });

    return {
      totalMinutes: weekEntries.reduce((sum, e) => sum + (e.duration || 0), 0),
      totalCalories: weekEntries.reduce((sum, e) => sum + (e.caloriesBurned || 0), 0),
      sessionCount: weekEntries.length,
      daysActive: new Set(weekEntries.map(e => e.date)).size,
    };
  }, [exerciseEntries, date]);

  return {
    // Data
    entries: todayEntries,
    entriesByType,
    totalMinutes,
    totalCaloriesBurned,
    weeklyStats,
    
    // Operations
    addEntry,
    deleteEntry,
    getTypeStats,
    calculateCaloriesBurned,
    
    // Metadata
    date,
    entryCount: todayEntries.length,
    isEmpty: todayEntries.length === 0,
    
    // Reference data
    exerciseTypes: EXERCISE_TYPES,
  };
};

export default useExercise;
