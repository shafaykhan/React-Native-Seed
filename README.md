# React Native Seed 🌱

> A clean, scalable, production-ready React Native starter template.
> Built to be reused across many future mobile applications.

---

## Overview

**React Native Seed** is a lightweight starter repository, not a business app.
It provides the foundational architecture required by almost every mobile application:
navigation, state management, local storage, a design token system, and reusable components.

Future apps are developed on separate Git branches, reusing this architecture.

---

## Node.js & NVM Setup

This project requires **Node.js v22.11.0 or newer**.

```bash
# Ensure you're on Node 22
nvm use 22
node -v
# Expected: v22.x.x
```

> ⚠️ React Native 0.86+ officially requires Node >= 22.11.0.
> If you encounter build issues, clear npm cache: `npm cache clean --force`

---

## Tech Stack

| Layer | Library |
|---|---|
| Framework | React Native 0.86 |
| Language | TypeScript (strict) |
| Navigation | React Navigation (native-stack) |
| State | Zustand |
| Storage | React Native MMKV |
| Animations | React Native Reanimated |
| Gestures | React Native Gesture Handler |
| Safe Areas | React Native Safe Area Context |
| Screen Opt. | React Native Screens |

---

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd "React Native Seed"
```

### 2. Switch to Node 22

```bash
nvm use 22
node -v  # v22.x.x
```

### 3. Install dependencies

```bash
npm install
```

---

## Android Setup

### Prerequisites
- Android Studio installed
- Android SDK configured (API 33+)
- `ANDROID_HOME` environment variable set
- An emulator or physical device connected

### Run on Android

```bash
# Start Metro bundler
npm start

# In a new terminal
npm run android
# or
npx react-native run-android
```

### Verify emulator is running

```bash
adb devices
# Should list your device/emulator
```

---

## iOS Setup

### Prerequisites (macOS only)
- Xcode 14+ installed
- CocoaPods installed (`sudo gem install cocoapods`)

### Install Pods

```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

### Run on iOS

```bash
npm start

# In a new terminal
npm run ios
# or
npx react-native run-ios
```

---

## Folder Structure

```
React Native Seed/
├── android/                   # Android native project
├── ios/                       # iOS native project
├── src/
│   ├── assets/
│   │   ├── fonts/             # Custom font files (.ttf, .otf)
│   │   ├── icons/             # SVG or PNG icons
│   │   └── images/            # App images
│   ├── components/
│   │   └── common/
│   │       ├── AppButton.tsx  # Themed button with variants
│   │       ├── AppText.tsx    # Themed text with presets
│   │       └── ScreenContainer.tsx  # Safe area screen wrapper
│   ├── constants/
│   │   ├── appConstants.ts    # Global app constants
│   │   └── messages.ts        # User-facing strings
│   ├── hooks/                 # Custom React hooks
│   ├── navigation/
│   │   ├── RootNavigator.tsx  # Main navigation stack
│   │   └── routes.ts          # Route name constants
│   ├── screens/
│   │   └── HomeScreen.tsx     # Entry screen
│   ├── storage/
│   │   ├── mmkv.ts            # MMKV instance + helpers
│   │   └── storageKeys.ts     # Storage key constants
│   ├── store/
│   │   ├── appStore.ts        # Zustand app store
│   │   └── index.ts           # Store barrel export
│   ├── theme/
│   │   ├── colors.ts          # Light/dark color tokens
│   │   ├── spacing.ts         # 4pt grid spacing system
│   │   ├── typography.ts      # Font sizes, weights, presets
│   │   └── index.ts           # Theme barrel export
│   ├── types/
│   │   └── navigation.d.ts    # Navigation TypeScript types
│   └── utils/
│       ├── helpers.ts         # Generic utility functions
│       └── logger.ts          # Dev/prod logging utility
├── App.tsx                    # App entry point
├── index.js                   # React Native registration
├── babel.config.js            # Babel + Reanimated plugin
├── tsconfig.json              # TypeScript strict config
├── .eslintrc.js               # ESLint rules
├── .prettierrc.js             # Prettier formatting
├── PROJECT_CONTEXT.md         # Architecture reference
└── README.md                  # This file
```

---

## Git Branching Strategy

```
main                          # Initial project setup
 └── starter-template         # Full architecture (this branch)
      ├── feature/prompt-vault
      ├── feature/stock-journal
      ├── feature/billing-app
      ├── feature/expense-manager
      └── feature/other-apps
```

### Creating a New App Branch

```bash
# Always branch from starter-template
git checkout starter-template
git pull origin starter-template

# Create your app branch
git checkout -b feature/my-app-name

# Start developing
npm start
```

### Rules
1. Never commit app-specific code to `starter-template`
2. Always branch from `starter-template`, not `main`
3. Update `PROJECT_CONTEXT.md` when making architectural changes
4. Keep components in `src/components/common/` generic and reusable

---

## Available Scripts

```bash
npm start          # Start Metro bundler
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run lint       # Run ESLint
npm test           # Run Jest tests
```

---

## TypeScript

Strict mode is enabled. Run type checking without building:

```bash
npx tsc --noEmit
```

---

## Code Quality

```bash
# Lint
npm run lint

# Format with Prettier
npx prettier --write "src/**/*.{ts,tsx}"

# Type check
npx tsc --noEmit
```

---

## Phase 2 Git Commands

```bash
git add .
git commit -m "feat: add React Native Seed starter template"
git checkout -b starter-template
git push origin main
git push origin starter-template
```

---

## Contributing

This repo is a personal starter template. When making changes:
1. Read `PROJECT_CONTEXT.md` first
2. Keep changes generic and reusable
3. Update `PROJECT_CONTEXT.md` for any architecture changes
4. Test on both Android and iOS before merging

---

*React Native Seed — Built once, reused forever.*
