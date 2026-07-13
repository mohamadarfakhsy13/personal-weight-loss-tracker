# Development Build Setup

## Overview
Your app is now configured to run directly on iOS Simulator without needing Expo Go.

## What Changed

### 1. Installed Dependencies
- ✅ `expo-dev-client` - Enables development builds
- ✅ `react-native-gesture-handler` - Required for React Navigation

### 2. Updated Scripts
New npm scripts in `package.json`:

```bash
# Start development server for dev client
npm run start:dev

# Build and run on iOS Simulator (direct build)
npm run ios:dev

# Build and run on Android (direct build)
npm run android:dev

# Rebuild native code after adding new native dependencies
npm run prebuild

# Clean rebuild (removes existing native code first)
npm run prebuild:clean
```

### 3. Native Project Generated
- iOS native project rebuilt with all dependencies
- CocoaPods installed and configured
- All native modules linked

## How to Use

### First Time / After Adding Native Modules
```bash
# Clean rebuild native code
npm run prebuild:clean

# Build and launch on iOS Simulator
npm run ios:dev
```

### Regular Development
```bash
# Just build and run (faster than prebuild)
npm run ios:dev
```

### Switching Between Dev Client and Expo Go
```bash
# Use development client
npm run start:dev

# Use Expo Go (original method)
npm start
```

## Benefits of Development Build

1. **No Expo Go Dependency** - App runs natively on simulator
2. **Custom Native Code** - Can add any native module
3. **Faster Development** - Direct hot reload without scanning QR codes
4. **True Native Experience** - Matches production build behavior
5. **Better Debugging** - Access to native debuggers

## File Structure
```
ios/                          # Native iOS project
├── personalweightlosstracker/
│   ├── AppDelegate.swift
│   └── Info.plist
├── Podfile                   # CocoaPods dependencies
└── personalweightlosstracker.xcodeproj/
```

## Troubleshooting

### Build Fails
```bash
# Clean and rebuild
npm run prebuild:clean
cd ios && pod install && cd ..
npm run ios:dev
```

### Metro Bundler Issues
```bash
# Clear cache
npx expo start --clear
```

### New Native Dependency Added
```bash
# Always rebuild after adding native modules
npm run prebuild
npm run ios:dev
```

## Next Steps

The app will automatically open in the iOS Simulator when the build completes. Future builds will be faster as iOS caches compiled native code.
