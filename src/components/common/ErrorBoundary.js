/**
 * Error Boundary Component
 * Catches JavaScript errors in child components
 */

import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Config } from '../../config';
import { COLORS } from '../../constants';

/**
 * @typedef {Object} ErrorBoundaryState
 * @property {boolean} hasError - Whether an error occurred
 * @property {Error|null} error - The error object
 * @property {Object|null} errorInfo - Component stack info
 */

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  /**
   * Update state when error occurs
   * @param {Error} error - The error
   * @returns {ErrorBoundaryState}
   */
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  /**
   * Log error information
   * @param {Error} error - The error
   * @param {Object} errorInfo - Component stack info
   */
  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    
    // Log to console in development (with safe logging)
    if (Config.enableLogging) {
      try {
        if (console && typeof console.error === 'function') {
          console.error('ErrorBoundary caught an error:', error);
          if (errorInfo && errorInfo.componentStack) {
            console.error('Component stack:', errorInfo.componentStack);
          }
        }
      } catch (e) {
        // Silently fail if console is not available
      }
    }

    // TODO: Send to error reporting service (Sentry, etc.)
    // ErrorReportingService.captureException(error, { extra: errorInfo });

    // Call optional onError callback
    if (typeof this.props.onError === 'function') {
      try {
        this.props.onError(error, errorInfo);
      } catch (e) {
        // Silently fail if callback throws
      }
    }
  }

  /**
   * Reset error state
   */
  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });

    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    const { hasError, error, errorInfo } = this.state;
    const { fallback, children, showDetails } = this.props;

    if (hasError) {
      // Custom fallback UI
      if (fallback) {
        return typeof fallback === 'function' 
          ? fallback({ error, errorInfo, reset: this.handleReset })
          : fallback;
      }

      // Default error UI
      return (
        <View style={styles.container}>
          <View style={styles.content}>
            <Text style={styles.emoji}>😅</Text>
            <Text style={styles.title}>Oops! Something went wrong</Text>
            <Text style={styles.message}>
              We encountered an unexpected error. Please try again.
            </Text>

            {showDetails && error && (
              <ScrollView style={styles.detailsContainer}>
                <Text style={styles.errorName}>{error.name}</Text>
                <Text style={styles.errorMessage}>{error.message}</Text>
                {errorInfo && errorInfo.componentStack && (
                  <Text style={styles.stack}>
                    {errorInfo.componentStack}
                  </Text>
                )}
              </ScrollView>
            )}

            <TouchableOpacity 
              style={styles.button} 
              onPress={this.handleReset}
              activeOpacity={0.7}
            >
              <Text style={styles.buttonText}>Try Again</Text>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return children;
  }
}

// Default props
ErrorBoundary.defaultProps = {
  showDetails: Config.isDevelopment,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    maxWidth: 350,
  },
  emoji: {
    fontSize: 60,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  detailsContainer: {
    maxHeight: 150,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 12,
    marginBottom: 24,
    width: '100%',
  },
  errorName: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.danger,
    marginBottom: 4,
  },
  errorMessage: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  stack: {
    fontSize: 10,
    color: '#888',
    fontFamily: 'monospace',
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    minWidth: 150,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default ErrorBoundary;
