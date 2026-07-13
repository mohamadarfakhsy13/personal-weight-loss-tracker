/**
 * Card Component
 * Consistent card styling across the app
 * 
 * Senior Pattern: Composable UI Component
 * - Consistent elevation and shadows
 * - Flexible header/footer sections
 * - Pressable variant for interactivity
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../../constants';

/**
 * Card component props
 * @typedef {Object} CardProps
 * @property {string} title - Card title
 * @property {string} subtitle - Card subtitle
 * @property {React.ReactNode} children - Card content
 * @property {React.ReactNode} rightAction - Right side action element
 * @property {Function} onPress - Press handler (makes card pressable)
 * @property {Object} style - Additional styles
 */

const Card = ({
  title,
  subtitle,
  children,
  rightAction,
  onPress,
  style,
  contentStyle,
  noPadding = false,
}) => {
  const Wrapper = onPress ? TouchableOpacity : View;
  const wrapperProps = onPress 
    ? { onPress, activeOpacity: 0.7 } 
    : {};

  return (
    <Wrapper 
      style={[styles.card, style]} 
      {...wrapperProps}
    >
      {(title || subtitle || rightAction) && (
        <View style={styles.header}>
          <View style={styles.headerText}>
            {title && <Text style={styles.title}>{title}</Text>}
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          {rightAction && (
            <View style={styles.rightAction}>{rightAction}</View>
          )}
        </View>
      )}
      
      <View style={[
        !noPadding && styles.content, 
        contentStyle
      ]}>
        {children}
      </View>
    </Wrapper>
  );
};

/**
 * Stat card for displaying metrics
 */
export const StatCard = ({ 
  label, 
  value, 
  unit, 
  icon, 
  color = COLORS.primary,
  trend,
  onPress,
}) => (
  <Card style={styles.statCard} onPress={onPress}>
    <View style={styles.statContent}>
      {icon && <Text style={styles.statIcon}>{icon}</Text>}
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      {unit && <Text style={styles.statUnit}>{unit}</Text>}
    </View>
    <Text style={styles.statLabel}>{label}</Text>
    {trend !== undefined && (
      <Text style={[
        styles.trend,
        trend >= 0 ? styles.trendUp : styles.trendDown
      ]}>
        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
      </Text>
    )}
  </Card>
);

/**
 * Section card with header action
 */
export const SectionCard = ({ 
  title, 
  actionText, 
  onAction, 
  children,
  ...props 
}) => (
  <Card 
    title={title}
    rightAction={
      actionText && onAction ? (
        <TouchableOpacity onPress={onAction}>
          <Text style={styles.actionText}>{actionText}</Text>
        </TouchableOpacity>
      ) : null
    }
    {...props}
  >
    {children}
  </Card>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  rightAction: {
    marginLeft: 12,
  },
  content: {
    padding: 16,
  },
  actionText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
  },
  
  // StatCard styles
  statCard: {
    padding: 16,
    alignItems: 'center',
    minWidth: 100,
  },
  statContent: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  statIcon: {
    fontSize: 20,
    marginRight: 4,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
  },
  statUnit: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginLeft: 2,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  trend: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
  trendUp: {
    color: COLORS.success,
  },
  trendDown: {
    color: COLORS.danger,
  },
});

export default Card;
