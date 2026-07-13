/**
 * Loading Component
 * Consistent loading states across the app
 * 
 * Senior Pattern: Reusable UI Component
 * - Consistent loading experience
 * - Multiple size/style variants
 * - Accessibility support
 */

import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants';

/**
 * Loading component props
 * @typedef {Object} LoadingProps
 * @property {'small'|'medium'|'large'} size - Indicator size
 * @property {string} message - Optional loading message
 * @property {boolean} fullScreen - Cover entire screen
 * @property {boolean} overlay - Show with dark overlay
 * @property {string} color - Custom color
 */

/**
 * Loading indicator component
 * @param {LoadingProps} props
 */
const Loading = ({
  size = 'medium',
  message,
  fullScreen = false,
  overlay = false,
  color = COLORS.primary,
  style,
}) => {
  const indicatorSize = {
    small: 'small',
    medium: 'large',
    large: 'large',
  }[size];

  const Content = () => (
    <View style={[styles.content, style]}>
      <ActivityIndicator 
        size={indicatorSize} 
        color={color}
        accessibilityLabel="Loading"
      />
      {message && (
        <Text style={[styles.message, { color }]}>
          {message}
        </Text>
      )}
    </View>
  );

  if (fullScreen) {
    return (
      <View 
        style={[
          styles.fullScreen, 
          overlay && styles.overlay
        ]}
        accessibilityRole="progressbar"
        accessibilityLabel={message || "Loading content"}
      >
        <Content />
      </View>
    );
  }

  return <Content />;
};

/**
 * Full screen loading with message
 */
export const LoadingScreen = ({ message = 'Loading...' }) => (
  <Loading fullScreen message={message} />
);

/**
 * Inline loading for buttons/small spaces
 */
export const LoadingInline = ({ color = '#fff' }) => (
  <Loading size="small" color={color} />
);

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    textAlign: 'center',
  },
  fullScreen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 999,
  },
});

export default Loading;
