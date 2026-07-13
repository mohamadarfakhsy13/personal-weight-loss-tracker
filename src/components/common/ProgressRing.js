/**
 * ProgressRing Component
 * Circular progress indicator
 * 
 * Senior Pattern: Animated UI Component
 * - Smooth animations
 * - Configurable appearance
 * - Performant rendering with React.memo
 */

import React, { memo, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { COLORS } from '../../constants';

/**
 * ProgressRing component props
 * @typedef {Object} ProgressRingProps
 * @property {number} progress - Progress percentage (0-100)
 * @property {number} size - Ring diameter
 * @property {number} strokeWidth - Ring thickness
 * @property {string} color - Progress color
 * @property {string} backgroundColor - Track color
 * @property {React.ReactNode} children - Center content
 */

const ProgressRing = memo(({
  progress = 0,
  size = 120,
  strokeWidth = 10,
  color = COLORS.primary,
  backgroundColor = '#3A3A3A',
  children,
  showPercentage = false,
}) => {
  // Clamp progress to 0-100
  const clampedProgress = Math.min(100, Math.max(0, progress));
  
  // Calculate circle properties
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clampedProgress / 100) * circumference;
  
  // Center point
  const center = size / 2;

  // Determine color based on progress
  const progressColor = useMemo(() => {
    if (typeof color === 'function') {
      return color(clampedProgress);
    }
    return color;
  }, [color, clampedProgress]);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${center}, ${center}`}>
          {/* Background circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={backgroundColor}
            strokeWidth={strokeWidth}
            fill="none"
          />
          
          {/* Progress circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={progressColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="none"
          />
        </G>
      </Svg>
      
      {/* Center content */}
      <View style={styles.centerContent}>
        {children || (showPercentage && (
          <Text style={styles.percentage}>
            {Math.round(clampedProgress)}%
          </Text>
        ))}
      </View>
    </View>
  );
});

ProgressRing.displayName = 'ProgressRing';

/**
 * Calorie ring with formatted display
 */
export const CalorieRing = memo(({
  eaten,
  target,
  burned = 0,
  size = 160,
}) => {
  const netCalories = eaten - burned;
  const progress = target > 0 ? Math.min(100, (netCalories / target) * 100) : 0;
  const remaining = Math.max(0, target - netCalories);
  const isOverTarget = netCalories > target;

  // Color based on progress
  const getColor = (p) => {
    if (p > 100) return COLORS.danger;
    if (p > 85) return COLORS.warning;
    return COLORS.success;
  };

  return (
    <ProgressRing
      progress={progress}
      size={size}
      strokeWidth={12}
      color={getColor}
    >
      <View style={styles.calorieContent}>
        <Text style={[
          styles.calorieValue,
          isOverTarget && styles.overTarget
        ]}>
          {remaining}
        </Text>
        <Text style={styles.calorieLabel}>
          {isOverTarget ? 'over' : 'remaining'}
        </Text>
      </View>
    </ProgressRing>
  );
});

CalorieRing.displayName = 'CalorieRing';

/**
 * Habit progress ring
 */
export const HabitRing = memo(({
  completed,
  total,
  size = 100,
}) => {
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <ProgressRing
      progress={progress}
      size={size}
      strokeWidth={8}
      color={COLORS.success}
    >
      <View style={styles.habitContent}>
        <Text style={styles.habitValue}>{completed}/{total}</Text>
        <Text style={styles.habitLabel}>habits</Text>
      </View>
    </ProgressRing>
  );
});

HabitRing.displayName = 'HabitRing';

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  centerContent: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentage: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
  },
  
  // Calorie ring styles
  calorieContent: {
    alignItems: 'center',
  },
  calorieValue: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
  },
  calorieLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  overTarget: {
    color: COLORS.danger,
  },
  
  // Habit ring styles
  habitContent: {
    alignItems: 'center',
  },
  habitValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.text,
  },
  habitLabel: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },
});

export default ProgressRing;
