import AsyncStorage from '@react-native-async-storage/async-storage';

// Generate unique ID
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Get today's date string
export const getToday = () => {
  return new Date().toISOString().split('T')[0];
};

// Format date for display
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });
};

// Check if date is weekend
export const isWeekend = (dateString) => {
  const day = new Date(dateString).getDay();
  return day === 0 || day === 6;
};

// Calculate BMR using Mifflin-St Jeor Equation
export const calculateBMR = (profile) => {
  const { weight, height, age, gender } = profile;
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

// Calculate TDEE (Total Daily Energy Expenditure)
export const calculateTDEE = (profile) => {
  const bmr = calculateBMR(profile);
  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9,
  };
  return Math.round(bmr * (multipliers[profile.activityLevel] || 1.2));
};

// Calculate daily calorie target
export const getCalorieTarget = (plan, date = getToday()) => {
  return isWeekend(date) ? plan.weekendCalorieLimit : plan.weekdayCalorieLimit;
};

// Storage helpers
export const saveToStorage = async (key, data) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to storage:', error);
  }
};

export const getFromStorage = async (key) => {
  try {
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error reading from storage:', error);
    return null;
  }
};

// Calculate daily stats
export const calculateDailyStats = (date, foodEntries, exerciseEntries, habitEntry, plan) => {
  const dayFood = foodEntries.filter(f => f.date === date);
  const dayExercise = exerciseEntries.filter(e => e.date === date);
  
  const caloriesEaten = dayFood.reduce((sum, f) => sum + f.calories, 0);
  const caloriesBurned = dayExercise.reduce((sum, e) => sum + e.caloriesBurned, 0);
  const target = getCalorieTarget(plan, date);
  const caloriesRemaining = target - caloriesEaten + caloriesBurned;
  const calorieDeficit = target - caloriesEaten + caloriesBurned;
  const exerciseMinutes = dayExercise.reduce((sum, e) => sum + e.duration, 0);
  
  const habits = habitEntry?.habits;
  const habitsCompleted = habits 
    ? Object.values(habits).filter(Boolean).length 
    : 0;
  
  return {
    date,
    caloriesEaten,
    caloriesBurned,
    caloriesRemaining,
    calorieDeficit,
    steps: 0,
    waterGlasses: habits?.water ? 8 : 0,
    exerciseMinutes,
    habitsCompleted,
    totalHabits: 9,
  };
};

// Calculate weight trend
export const calculateWeightTrend = (weightEntries) => {
  if (weightEntries.length < 2) return 0;
  const sorted = [...weightEntries].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  const latest = sorted[0].weight;
  const previous = sorted[1].weight;
  return latest - previous;
};

// Estimate weekly weight loss
export const estimateWeightLoss = (avgDeficit, weeks = 1) => {
  // 7700 calories = 1 kg of body fat
  return (avgDeficit * 7 * weeks) / 7700;
};
