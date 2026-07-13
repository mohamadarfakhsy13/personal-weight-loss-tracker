/**
 * EmptyState Component
 * Consistent empty state displays
 * 
 * Senior Pattern: Reusable UI Component
 * - Clear communication of empty states
 * - Optional action button
 * - Customizable appearance
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants';

/**
 * EmptyState component props
 * @typedef {Object} EmptyStateProps
 * @property {string} emoji - Emoji icon
 * @property {string} title - Main title
 * @property {string} message - Description text
 * @property {string} actionText - Button text
 * @property {Function} onAction - Button press handler
 */

const EmptyState = ({
  emoji = '📭',
  title = 'Nothing here yet',
  message = 'Add some items to get started',
  actionText,
  onAction,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      
      {actionText && onAction && (
        <TouchableOpacity 
          style={styles.button} 
          onPress={onAction}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>{actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

/**
 * Preset empty states for common scenarios
 */
export const EmptyFoodLog = ({ onAdd }) => (
  <EmptyState
    emoji="🍽️"
    title="No meals logged"
    message="Track what you eat to monitor your calories"
    actionText="Add First Meal"
    onAction={onAdd}
  />
);

export const EmptyExercise = ({ onAdd }) => (
  <EmptyState
    emoji="🏃"
    title="No exercises yet"
    message="Log your workouts to track calories burned"
    actionText="Add Exercise"
    onAction={onAdd}
  />
);

export const EmptyHabits = () => (
  <EmptyState
    emoji="✅"
    title="Start your habits"
    message="Check off your daily habits as you complete them"
  />
);

export const EmptyReports = () => (
  <EmptyState
    emoji="📊"
    title="No data yet"
    message="Start logging food and exercise to see your reports"
  />
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emoji: {
    fontSize: 48,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
    maxWidth: 250,
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default EmptyState;
