import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS } from '../constants';
import { estimateWeightLoss } from '../utils';

export const ReportsScreen = () => {
  const { foodEntries, exerciseEntries, habitEntries, weightEntries } = useApp();
  const [period, setPeriod] = useState('weekly');

  const stats = useMemo(() => {
    const today = new Date();
    let startDate;
    let days;

    switch (period) {
      case 'daily':
        startDate = today;
        days = 1;
        break;
      case 'weekly':
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 7);
        days = 7;
        break;
      case 'monthly':
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 30);
        days = 30;
        break;
      default:
        startDate = new Date(today);
        startDate.setDate(startDate.getDate() - 7);
        days = 7;
    }

    let totalCaloriesEaten = 0;
    let totalCaloriesBurned = 0;
    let totalExerciseMinutes = 0;
    let totalHabitsCompleted = 0;
    let totalHabits = 0;
    let daysWithData = 0;

    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i + 1);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayFood = foodEntries.filter(f => f.date === dateStr);
      const dayExercise = exerciseEntries.filter(e => e.date === dateStr);
      const dayHabit = habitEntries.find(h => h.date === dateStr);

      if (dayFood.length > 0 || dayExercise.length > 0 || dayHabit) {
        daysWithData++;
      }

      totalCaloriesEaten += dayFood.reduce((sum, f) => sum + f.calories, 0);
      totalCaloriesBurned += dayExercise.reduce((sum, e) => sum + e.caloriesBurned, 0);
      totalExerciseMinutes += dayExercise.reduce((sum, e) => sum + e.duration, 0);
      
      if (dayHabit) {
        totalHabitsCompleted += Object.values(dayHabit.habits).filter(Boolean).length;
        totalHabits += 9;
      }
    }

    const avgCaloriesEaten = daysWithData > 0 ? Math.round(totalCaloriesEaten / daysWithData) : 0;
    const avgCaloriesBurned = daysWithData > 0 ? Math.round(totalCaloriesBurned / daysWithData) : 0;
    const avgDeficit = avgCaloriesEaten > 0 ? 1400 - avgCaloriesEaten + avgCaloriesBurned : 0;
    const estLoss = estimateWeightLoss(avgDeficit, period === 'weekly' ? 1 : period === 'monthly' ? 4 : 0.14);

    // Weight change
    const periodWeights = weightEntries.filter(w => new Date(w.date) >= startDate);
    const weightChange = periodWeights.length >= 2 
      ? periodWeights[periodWeights.length - 1].weight - periodWeights[0].weight 
      : 0;

    return {
      totalCaloriesEaten,
      totalCaloriesBurned,
      totalExerciseMinutes,
      avgCaloriesEaten,
      avgCaloriesBurned,
      avgDeficit,
      estimatedLoss: estLoss,
      weightChange,
      habitsRate: totalHabits > 0 ? Math.round((totalHabitsCompleted / totalHabits) * 100) : 0,
      daysWithData,
    };
  }, [period, foodEntries, exerciseEntries, habitEntries, weightEntries]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Reports</Text>
        <Text style={styles.headerSubtitle}>Track your progress</Text>
      </View>

      <View style={styles.periodSelector}>
        {['daily', 'weekly', 'monthly'].map(p => (
          <TouchableOpacity
            key={p}
            style={[styles.periodButton, period === p && styles.periodButtonActive]}
            onPress={() => setPeriod(p)}
          >
            <Text style={[styles.periodText, period === p && styles.periodTextActive]}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryGrid}>
        <View style={[styles.summaryCard, { borderTopColor: COLORS.primary }]}>
          <Text style={styles.summaryLabel}>Avg Calories In</Text>
          <Text style={styles.summaryValue}>{stats.avgCaloriesEaten}</Text>
          <Text style={styles.summaryUnit}>kcal/day</Text>
        </View>
        <View style={[styles.summaryCard, { borderTopColor: COLORS.accent }]}>
          <Text style={styles.summaryLabel}>Avg Burned</Text>
          <Text style={styles.summaryValue}>{stats.avgCaloriesBurned}</Text>
          <Text style={styles.summaryUnit}>kcal/day</Text>
        </View>
        <View style={[styles.summaryCard, { borderTopColor: stats.avgDeficit >= 0 ? COLORS.success : COLORS.danger }]}>
          <Text style={styles.summaryLabel}>Avg Deficit</Text>
          <Text style={[styles.summaryValue, { color: stats.avgDeficit >= 0 ? COLORS.success : COLORS.danger }]}>
            {stats.avgDeficit >= 0 ? '+' : ''}{stats.avgDeficit}
          </Text>
          <Text style={styles.summaryUnit}>kcal/day</Text>
        </View>
        <View style={[styles.summaryCard, { borderTopColor: '#9C27B0' }]}>
          <Text style={styles.summaryLabel}>Habits Rate</Text>
          <Text style={styles.summaryValue}>{stats.habitsRate}%</Text>
          <Text style={styles.summaryUnit}>completed</Text>
        </View>
      </View>

      {/* Weight Change Card */}
      <View style={styles.weightCard}>
        <Text style={styles.cardTitle}>Weight Progress</Text>
        <View style={styles.weightRow}>
          <View style={styles.weightStat}>
            <Text style={[styles.weightValue, { 
              color: stats.weightChange < 0 ? COLORS.success : stats.weightChange > 0 ? COLORS.danger : COLORS.text 
            }]}>
              {stats.weightChange > 0 ? '+' : ''}{stats.weightChange.toFixed(1)} kg
            </Text>
            <Text style={styles.weightLabel}>Actual Change</Text>
          </View>
          <View style={styles.weightDivider} />
          <View style={styles.weightStat}>
            <Text style={[styles.weightValue, { color: COLORS.secondary }]}>
              -{stats.estimatedLoss.toFixed(2)} kg
            </Text>
            <Text style={styles.weightLabel}>Estimated Loss</Text>
          </View>
        </View>
      </View>

      {/* Total Exercise */}
      <View style={styles.exerciseCard}>
        <Text style={styles.cardTitle}>Exercise Summary</Text>
        <View style={styles.exerciseRow}>
          <View style={styles.exerciseStat}>
            <Text style={styles.exerciseEmoji}>⏱️</Text>
            <Text style={styles.exerciseValue}>{stats.totalExerciseMinutes}</Text>
            <Text style={styles.exerciseLabel}>total minutes</Text>
          </View>
          <View style={styles.exerciseStat}>
            <Text style={styles.exerciseEmoji}>🔥</Text>
            <Text style={styles.exerciseValue}>{stats.totalCaloriesBurned}</Text>
            <Text style={styles.exerciseLabel}>calories burned</Text>
          </View>
        </View>
      </View>

      {/* Insights */}
      <View style={styles.insightsCard}>
        <Text style={styles.cardTitle}>Insights</Text>
        
        <View style={styles.insightItem}>
          <Text style={styles.insightEmoji}>
            {stats.avgDeficit >= 500 ? '🎯' : stats.avgDeficit >= 200 ? '👍' : '⚠️'}
          </Text>
          <Text style={styles.insightText}>
            {stats.avgDeficit >= 500 
              ? "Excellent deficit! You're on track for steady weight loss." 
              : stats.avgDeficit >= 200 
                ? "Good progress! Consider adding more exercise." 
                : "Try to reduce calories or increase activity."}
          </Text>
        </View>

        <View style={styles.insightItem}>
          <Text style={styles.insightEmoji}>
            {stats.habitsRate >= 80 ? '⭐' : stats.habitsRate >= 50 ? '💪' : '🌱'}
          </Text>
          <Text style={styles.insightText}>
            {stats.habitsRate >= 80 
              ? "Great habit consistency! Keep it up!" 
              : stats.habitsRate >= 50 
                ? "Building good habits. Focus on consistency." 
                : "Try to complete more daily habits."}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#607D8B',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  headerSubtitle: {
    fontSize: 16,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  periodSelector: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    margin: 16,
    borderRadius: 12,
    padding: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },
  periodButtonActive: {
    backgroundColor: COLORS.primary,
  },
  periodText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textLight,
  },
  periodTextActive: {
    color: COLORS.surface,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  summaryCard: {
    width: '46%',
    backgroundColor: COLORS.surface,
    margin: '2%',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  summaryUnit: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  weightCard: {
    backgroundColor: COLORS.surface,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  weightRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weightStat: {
    flex: 1,
    alignItems: 'center',
  },
  weightValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  weightLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  weightDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
    marginHorizontal: 16,
  },
  exerciseCard: {
    backgroundColor: COLORS.surface,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  exerciseRow: {
    flexDirection: 'row',
  },
  exerciseStat: {
    flex: 1,
    alignItems: 'center',
  },
  exerciseEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  exerciseValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  exerciseLabel: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  insightsCard: {
    backgroundColor: COLORS.surface,
    margin: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 32,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  insightEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
    lineHeight: 20,
  },
});
