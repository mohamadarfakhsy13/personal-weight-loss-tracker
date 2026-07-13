# Personal Weight Loss Tracker

A cross-platform mobile app for personal weight loss coaching built with React Native and Expo. Track your calories, exercise, habits, and weight progress all in one place!

## 🏗️ Architecture Highlights (Senior Level)

This project demonstrates senior-level React Native engineering practices:

### Design Patterns
- **Service Layer**: `StorageService`, `CalorieService`, `ValidationService` for business logic separation
- **Custom Hooks**: `useFoodLog`, `useExercise`, `useHabits`, `useProfile`, `useCalorieStats` for reusable stateful logic
- **Error Boundaries**: Graceful error handling and crash recovery
- **Memoization**: Strategic use of `useMemo`, `useCallback`, and `React.memo` for performance
- **Theme System**: Complete dark/light mode with persistent preferences

### Code Quality
- **ESLint + Prettier**: Consistent code formatting and linting
- **Barrel Exports**: Clean import paths with index files
- **JSDoc Comments**: Comprehensive documentation
- **Centralized Config**: Environment-specific configuration management

### Project Structure
```
src/
├── components/       # Reusable UI components
│   └── common/       # Generic components (Card, Loading, EmptyState, etc.)
├── config/           # App configuration
├── constants/        # App constants and enums
├── context/          # React Context providers
├── hooks/            # Custom hooks
├── navigation/       # Navigation configuration
├── screens/          # App screens
├── services/         # Business logic services
├── theme/            # Theme system with dark/light modes
└── utils/            # Helper functions
```

## Features

### 📊 Dashboard
- Daily calorie summary (eaten, burned, remaining)
- Weight trend tracking
- Exercise minutes and habits completion
- Daily status and motivation

### 🍽️ Food Log
- Track meals by category (breakfast, lunch, dinner, snacks, drinks, dessert)
- Quick calorie entry (<1 min as per requirements)
- Daily calorie totals
- Long-press to delete entries

### 🏃 Exercise Tracker
- Multiple exercise types: Walk, Brisk Walk, Run, Kettlebell, Strength, Cycling, Swimming, HIIT, Yoga
- Automatic calorie burn calculations
- Quick logging (<30 sec)
- Duration and calories burned tracking

### ✅ Habit Tracker
- 9 daily habits to track:
  - 💧 Water intake
  - 🥩 Protein consumption
  - 🍎 Fruits
  - 🥬 Vegetables
  - 🏃 Exercise
  - 🚫 No sugary drinks
  - 🌙 No supper
  - ⏰ Fasting window
  - ⚖️ Daily weigh-in
- Progress tracking with visual feedback

### 📈 Reports
- Daily, weekly, and monthly views
- Average calories in/out
- Calorie deficit tracking
- Estimated weight loss projection
- Habit completion rate

### 👤 User Profile
- Personal stats (weight, height, age, gender)
- Target weight goal
- Activity level selection
- Automatic TDEE calculation

## Default Plan

As per requirements:
- **Weekday calories**: ≤1300 kcal
- **Weekend calories**: ≤1500 kcal
- **Weekday exercise**: Kettlebell
- **Weekend exercise**: Walking
- **Fasting**: Intermittent Fasting (16:8)
- **Last meal**: Before 7PM
- **Water goal**: 8 glasses/day

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn
- Expo Go app on your mobile device (for testing on real devices)
- iOS Simulator (Mac only) or Android Emulator

### Installation

1. Clone the repository
```bash
cd personal-weight-loss-tracker
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

### Running the App

- **iOS Simulator**: Press `i` in the terminal or run `npm run ios`
- **Android Emulator**: Press `a` in the terminal or run `npm run android`
- **Web Browser**: Press `w` in the terminal or run `npm run web`
- **Physical Device**: Scan the QR code with Expo Go app

## Project Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # App screens
│   ├── DashboardScreen.js
│   ├── FoodLogScreen.js
│   ├── ExerciseScreen.js
│   ├── HabitsScreen.js
│   ├── ReportsScreen.js
│   └── ProfileScreen.js
├── navigation/     # Navigation configuration
│   └── AppNavigator.js
├── context/        # React Context providers
│   └── AppContext.js
├── hooks/          # Custom hooks
├── utils/          # Helper functions
│   └── index.js
└── constants/      # App constants
    └── index.js
```

## Development Commands

```bash
# Development
npm start          # Start Expo development server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run in web browser

# Code Quality
npm run lint       # Run ESLint
npm run lint:fix   # Run ESLint with auto-fix
npm run format     # Format code with Prettier
npm run format:check  # Check formatting without changing files

# Maintenance
npm run clean      # Clean install dependencies
```

## Tech Stack

- **Framework**: React Native with Expo SDK 57
- **Language**: JavaScript (ES2021+)
- **Navigation**: React Navigation v7 (Bottom Tabs + Stack)
- **State Management**: React Context + AsyncStorage
- **Styling**: React Native StyleSheet + Theme System
- **Code Quality**: ESLint + Prettier
- **SVG Support**: react-native-svg

## Acceptance Criteria

- [x] Meal logging in under 1 minute
- [x] Exercise logging in under 30 seconds
- [x] One-screen dashboard with all key metrics
- [x] Instant calorie calculations
- [x] Minimal typing (tap-based interface)

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details
