import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS, HABITS } from '../constants';
import { getToday, formatDate } from '../utils';

export const HabitsScreen = () => {
  const { habitEntries, updateHabits } = useApp();
  
  const today = getToday();
  const todayEntry = habitEntries.find(h => h.date === today);
  
  const currentHabits = todayEntry?.habits || {
    water: false,
    protein: false,
    fruits: false,
    vegetables: false,
    exercise: false,
    noSugaryDrinks: false,
    noSupper: false,
    fasting: false,
    weighIn: false,
  };

  const completedCount = Object.values(currentHabits).filter(Boolean).length;
  const totalHabits = Object.keys(currentHabits).length;
  const progress = (completedCount / totalHabits) * 100;

  const toggleHabit = (key) => {
    const updated = {
      ...currentHabits,
      [key]: !currentHabits[key],
    };
    updateHabits(today, updated);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Habit Tracker</Text>
        <Text style={styles.headerDate}>{formatDate(today)}</Text>
      </View>

      <View style={styles.progressCard}>
        <View style={styles.progressCircle}>
          <View style={[styles.progressFill, { height: `${progress}%` }]} />
          <Text style={styles.progressText}>{completedCount}/{totalHabits}</Text>
        </View>
        <View style={styles.progressInfo}>
          <Text style={styles.progressTitle}>Today's Progress</Text>
          <Text style={styles.progressSubtitle}>
            {completedCount === totalHabits 
              ? '🎉 All habits completed!' 
              : `${totalHabits - completedCount} habits remaining`}
          </Text>
        </View>
      </View>

      <View style={styles.habitsContainer}>
        {HABITS.map(habit => {
          const isCompleted = currentHabits[habit.key];
          return (
            <TouchableOpacity
              key={habit.key}
              style={[styles.habitItem, isCompleted && styles.habitItemCompleted]}
              onPress={() => toggleHabit(habit.key)}
            >
              <Text style={styles.habitIcon}>{habit.icon}</Text>
              <Text style={[styles.habitLabel, isCompleted && styles.habitLabelCompleted]}>
                {habit.label}
              </Text>
              <View style={[styles.checkbox, isCompleted && styles.checkboxChecked]}>
                {isCompleted && <Text style={styles.checkmark}>✓</Text>}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.motivationCard}>
        <Text style={styles.motivationEmoji}>
          {progress >= 100 ? '🏆' : progress >= 70 ? '💪' : progress >= 50 ? '👍' : '🌱'}
        </Text>
        <Text style={styles.motivationText}>
          {progress >= 100 
            ? "Perfect day! You've mastered your habits!" 
            : progress >= 70 
              ? "Great progress! Keep pushing!" 
              : progress >= 50 
                ? "You're halfway there!" 
                : "Every small step counts!"}
        </Text>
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
    backgroundColor: '#9C27B0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
  headerDate: {
    fontSize: 16,
    color: COLORS.surface,
    opacity: 0.9,
    marginTop: 4,
  },
  progressCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    margin: 16,
    marginTop: -20,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  progressCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  progressFill: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: '#9C27B0',
  },
  progressText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    zIndex: 1,
  },
  progressInfo: {
    marginLeft: 20,
    flex: 1,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  progressSubtitle: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  habitsContainer: {
    paddingHorizontal: 16,
  },
  habitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  habitItemCompleted: {
    backgroundColor: '#E8F5E9',
  },
  habitIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  habitLabel: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  habitLabelCompleted: {
    color: COLORS.success,
    textDecorationLine: 'line-through',
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: COLORS.success,
    borderColor: COLORS.success,
  },
  checkmark: {
    color: COLORS.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
  motivationCard: {
    backgroundColor: COLORS.surface,
    margin: 16,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  motivationEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  motivationText: {
    fontSize: 16,
    color: COLORS.text,
    textAlign: 'center',
    lineHeight: 24,
  },
});
