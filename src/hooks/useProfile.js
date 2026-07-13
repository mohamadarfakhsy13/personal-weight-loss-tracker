/**
 * useProfile Hook
 * Manages user profile with validation and derived calculations
 * 
 * Senior Pattern: Custom Hook for User Data
 * - Encapsulates profile-related operations
 * - Integrates with calorie calculations
 * - Provides form handling helpers
 */

import { useMemo, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { CalorieService, ValidationService } from '../services';

/**
 * Hook for managing user profile
 * @returns {Object} Profile data and operations
 */
export const useProfile = () => {
  const { userProfile, setUserProfile } = useApp();

  // Calculate derived values
  const calculations = useMemo(() => {
    if (!userProfile.weight || !userProfile.height || !userProfile.age) {
      return null;
    }

    const bmr = CalorieService.calculateBMR(userProfile);
    const tdee = CalorieService.calculateTDEE(userProfile);
    const recommendations = CalorieService.getRecommendedCalories(userProfile, 'moderate');
    const macros = CalorieService.calculateMacros(recommendations.recommended);

    return {
      bmr,
      tdee,
      ...recommendations,
      macros,
    };
  }, [userProfile]);

  // Calculate BMI
  const bmi = useMemo(() => {
    if (!userProfile.weight || !userProfile.height) return null;
    
    const heightInMeters = userProfile.height / 100;
    const value = userProfile.weight / (heightInMeters * heightInMeters);
    
    let category;
    if (value < 18.5) category = 'underweight';
    else if (value < 25) category = 'normal';
    else if (value < 30) category = 'overweight';
    else category = 'obese';
    
    return {
      value: value.toFixed(1),
      category,
      healthyRange: { min: 18.5, max: 24.9 },
    };
  }, [userProfile.weight, userProfile.height]);

  // Calculate weight goal progress
  const goalProgress = useMemo(() => {
    if (!userProfile.weight || !userProfile.targetWeight) return null;
    
    const startWeight = userProfile.startWeight || userProfile.weight;
    const currentWeight = userProfile.weight;
    const targetWeight = userProfile.targetWeight;
    
    const totalToLose = startWeight - targetWeight;
    const lost = startWeight - currentWeight;
    const remaining = currentWeight - targetWeight;
    const percentage = totalToLose > 0 
      ? Math.min(100, Math.max(0, (lost / totalToLose) * 100))
      : 0;

    return {
      startWeight,
      currentWeight,
      targetWeight,
      totalToLose,
      lost: Math.max(0, lost),
      remaining: Math.max(0, remaining),
      percentage,
      isReached: currentWeight <= targetWeight,
    };
  }, [userProfile]);

  // Update profile with validation
  const updateProfile = useCallback(async (updates) => {
    const newProfile = { ...userProfile, ...updates };
    const validation = ValidationService.validateProfile(newProfile);
    
    if (!validation.isValid) {
      return { success: false, errors: validation.errors };
    }

    // Track weight change
    if (updates.weight && updates.weight !== userProfile.weight) {
      newProfile.lastWeightUpdate = new Date().toISOString();
    }

    await setUserProfile(newProfile);
    return { success: true, profile: newProfile };
  }, [userProfile, setUserProfile]);

  // Update single field
  const updateField = useCallback(async (field, value) => {
    return updateProfile({ [field]: value });
  }, [updateProfile]);

  // Reset profile to defaults
  const resetProfile = useCallback(async () => {
    const defaults = {
      weight: 70,
      height: 170,
      age: 30,
      gender: 'male',
      activityLevel: 'moderate',
      targetWeight: 65,
    };
    await setUserProfile(defaults);
    return { success: true };
  }, [setUserProfile]);

  // Check if profile is complete
  const isComplete = useMemo(() => {
    return !!(
      userProfile.weight &&
      userProfile.height &&
      userProfile.age &&
      userProfile.gender &&
      userProfile.activityLevel
    );
  }, [userProfile]);

  // Get incomplete fields
  const incompleteFields = useMemo(() => {
    const required = ['weight', 'height', 'age', 'gender', 'activityLevel'];
    return required.filter(field => !userProfile[field]);
  }, [userProfile]);

  return {
    // Data
    profile: userProfile,
    calculations,
    bmi,
    goalProgress,
    
    // Status
    isComplete,
    incompleteFields,
    
    // Operations
    updateProfile,
    updateField,
    resetProfile,
  };
};

export default useProfile;
