import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS } from '../constants';
import { getToday, calculateDailyStats, getCalorieTarget, calculateWeightTrend } from '../utils';

const StatCard = ({ title, value, subtitle, color = COLORS.primary }) => (
  <View style={[styles.statCard, { borderLeftColor: color }]}>
    <Text style={styles.statTitle}>{title}</Text>
    <Text style={[styles.statValue, { color }]}>{value}</Text>
    {subtitle && <Text style={styles.statSubtitle}>{subtitle}</Text>}
  </View>
);

const ProgressRing = ({ progress, label, value }) => (
  <View style={styles.progressContainer}>
    <View style={styles.progressRing}>
      <View style={[styles.progressFill, { 
        height: `${Math.min(progress, 100)}%`,
        backgroundColor: progress > 100 ? COLORS.danger : COLORS.primary 
      }]} />
      <Text style={styles.progressValue}>{value}</Text>
    </View>
    <Text style={styles.progressLabel}>{label}</Text>
  </View>
);

export const DashboardScreen = () => {
  const { 
    userProfile, 
    foodEntries, 
    exerciseEntries, 
    habitEntries, 
    weightEntries, 
    dailyPlan 
  } = useApp();

  const today = getToday();
  const todayHabit = habitEntries.find(h => h.date === today);
  
  const stats = calculateDailyStats(
    today,
    foodEntries,
    exerciseEntries,
    todayHabit,
    dailyPlan
  );

  const calorieTarget = getCalorieTarget(dailyPlan, today);
  const calorieProgress = (stats.caloriesEaten / calorieTarget) * 100;
  const weightTrend = calculateWeightTrend(weightEntries);
  const latestWeight = weightEntries.length > 0 
    ? weightEntries.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].weight
    : userProfile?.weight || 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello{userProfile?.name ? `, ${userProfile.name}` : ''}!</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          month: 'long', 
          day: 'numeric' 
        })}</Text>
      </View>

      {/* Calorie Summary */}
      <View style={styles.calorieCard}>
        <Text style={styles.cardTitle}>Today's Calories</Text>
        <View style={styles.calorieRow}>
          <ProgressRing 
            progress={calorieProgress}
            label="Eaten"
            value={`${stats.caloriesEaten}`}
          />
          <View style={styles.calorieSummary}>
            <Text style={styles.calorieTarget}>Target: {calorieTarget} kcal</Text>
            <Text style={[styles.calorieRemaining, { 
              color: stats.caloriesRemaining >= 0 ? COLORS.success : COLORS.danger 
            }]}>
              {stats.caloriesRemaining >= 0 ? 'Remaining' : 'Over by'}: {Math.abs(stats.caloriesRemaining)} kcal
            </Text>
            <Text style={styles.calorieBurned}>Burned: {stats.caloriesBurned} kcal</Text>
          </View>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsGrid}>
        <StatCard 
          title="Weight" 
          value={`${latestWeight} kg`}
          subtitle={weightTrend !== 0 ? `${weightTrend > 0 ? '+' : ''}${weightTrend.toFixed(1)} kg` : 'No change'}
          color={weightTrend < 0 ? COLORS.success : weightTrend > 0 ? COLORS.danger : COLORS.textLight}
        />
        <StatCard 
          title="Exercise" 
          value={`${stats.exerciseMinutes} min`}
          color={COLORS.secondary}
        />
        <StatCard 
          title="Habits" 
          value={`${stats.habitsCompleted}/${stats.totalHabits}`}
          color={COLORS.accent}
        />
        <StatCard 
          title="Deficit" 
          value={`${stats.calorieDeficit > 0 ? '+' : ''}${stats.calorieDeficit}`}
          subtitle="kcal"
          color={stats.calorieDeficit > 0 ? COLORS.success : COLORS.danger}
        />
      </View>

      {/* Status Summary */}
      <View style={styles.statusCard}>
        <Text style={styles.cardTitle}>Status</Text>
        <View style={styles.statusRow}>
          <Text style={styles.statusEmoji}>
            {stats.calorieDeficit >= 300 ? '🎉' : stats.calorieDeficit >= 0 ? '👍' : '⚠️'}
          </Text>
          <Text style={styles.statusText}>
            {stats.calorieDeficit >= 300 
              ? "Great job! You're on track for weight loss!" 
              : stats.calorieDeficit >= 0 
                ? "You're doing okay. Keep going!" 
                : "You've exceeded your calorie target."}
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
    backgroundColor: COLORS.primary,
  },
  greeting: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  date: {
    fontSize: 16,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  calorieCard: {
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
  calorieRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.border,
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  progressValue: {
    position: 'absolute',
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  progressLabel: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.textLight,
  },
  calorieSummary: {
    marginLeft: 24,
    flex: 1,
  },
  calorieTarget: {
    fontSize: 16,
    color: COLORS.text,
    marginBottom: 4,
  },
  calorieRemaining: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  calorieBurned: {
    fontSize: 14,
    color: COLORS.textLight,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  statCard: {
    backgroundColor: COLORS.surface,
    width: '46%',
    margin: '2%',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statTitle: {
    fontSize: 14,
    color: COLORS.textLight,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statSubtitle: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 4,
  },
  statusCard: {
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
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  statusText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
  },
});
