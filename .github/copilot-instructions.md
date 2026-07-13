<!-- Personal Weight Loss Tracker - React Native Expo Project -->

## Project Overview
A cross-platform mobile app (iOS/Android) for personal weight loss coaching built with React Native and Expo.

## Tech Stack
- **Framework**: React Native with Expo SDK 57
- **Language**: JavaScript (ES2021+)
- **Navigation**: React Navigation v7 (bottom tabs + stack)
- **State Management**: React Context + AsyncStorage
- **Styling**: StyleSheet + Theme System
- **Code Quality**: ESLint + Prettier

## Senior-Level Architecture

### Services Layer
- `StorageService` - Cached storage with debounced writes
- `CalorieService` - Calorie calculations and TDEE
- `ValidationService` - Input validation

### Custom Hooks
- `useFoodLog` - Food entry management
- `useExercise` - Exercise tracking
- `useHabits` - Habit management with streaks
- `useProfile` - User profile with calculations
- `useCalorieStats` - Daily statistics

### Components
- Error Boundary for crash protection
- Theme system with dark/light modes
- Reusable UI components (Card, Loading, EmptyState, ProgressRing)

## Project Structure
```
src/
├── components/     # Reusable UI components
│   └── common/     # Generic components
├── config/         # App configuration
├── constants/      # App constants
├── context/        # React Context providers
├── hooks/          # Custom hooks
├── navigation/     # Navigation configuration
├── screens/        # App screens
├── services/       # Business logic services
├── theme/          # Theme system
└── utils/          # Helper functions
```

## Setup Progress

- [x] Verify that the copilot-instructions.md file in the .github directory is created.

- [x] Scaffold the Project
	<!-- Create React Native Expo project with TypeScript -->

- [x] Customize the Project
	<!-- Add screens, navigation, and core features -->

- [x] Install Required Extensions

- [x] Compile the Project

- [x] Create and Run Task

- [x] Launch the Project

- [x] Ensure Documentation is Complete

- [x] Senior-Level Refactoring
  - [x] Config system
  - [x] StorageService with caching
  - [x] CalorieService for calculations
  - [x] ValidationService for input validation
  - [x] Custom hooks (useFoodLog, useExercise, useHabits, useProfile, useCalorieStats)
  - [x] Error Boundary component
  - [x] Reusable UI components (Card, Loading, EmptyState, ProgressRing)
  - [x] Theme system with dark/light modes
  - [x] ESLint + Prettier configuration
  - [x] Updated AppContext with memoization

## Development Commands
```bash
npm start          # Start Expo development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run in web browser
npm run lint       # Run ESLint
npm run lint:fix   # Fix ESLint issues
npm run format     # Format with Prettier
```

## Features
1. User Profile (weight, target, height, age, gender, activity level)
2. Dashboard (calories, steps, water, exercise, weight trend)
3. Food Log (meals, snacks, drinks, dessert with photos)
4. Exercise Tracker (walk, run, cycling, swimming, HIIT, yoga, kettlebell, strength)
5. My Plan (calorie limits, workout schedule, IF/fasting)
6. Habit Tracker (water, protein, fruits, vegetables, exercise habits)
7. Reports (daily/weekly/monthly summaries)
