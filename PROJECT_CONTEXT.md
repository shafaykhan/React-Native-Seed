# React Native Seed

## Purpose
Reusable React Native starter project for future mobile applications.
This repository is a clean, scalable foundation — not a business app.
Every future application is developed in its own Git branch.

---

## Tech Stack
- **React Native** 0.86+ (latest stable)
- **TypeScript** — Strict mode enabled
- **React Navigation** — Native stack navigator
- **Zustand** — Global state management
- **React Native MMKV** — Fast synchronous local storage
- **React Native Reanimated** — Smooth animations
- **React Native Gesture Handler** — Touch interactions
- **React Native Safe Area Context** — Safe insets
- **React Native Screens** — Native screen optimization

---

## Branch Strategy

```
main
 └── starter-template
      ├── feature/prompt-vault
      ├── feature/stock-journal
      ├── feature/billing-app
      ├── feature/expense-manager
      └── feature/other-apps
```

- `main` — Contains initial project setup only
- `starter-template` — Contains the full starter architecture (this branch)
- `feature/*` — Individual app ideas, always branched from `starter-template`

---

## Folder Structure

```
src/
├── assets/          # Images, icons, fonts
├── components/
│   └── common/      # AppText, AppButton, ScreenContainer
├── constants/       # appConstants, messages
├── hooks/           # Custom React hooks
├── navigation/      # RootNavigator, routes
├── screens/         # Screen components
├── storage/         # MMKV instance and helpers
├── store/           # Zustand stores
├── theme/           # colors, spacing, typography
├── types/           # Global TypeScript types
└── utils/           # logger, helpers
```

---

## Architecture Rules

1. **Never develop app-specific features in `starter-template`.**
2. **Create a dedicated `feature/*` branch for every app idea.**
3. **Update `PROJECT_CONTEXT.md` whenever major architecture changes are made.**
4. **Keep all components generic and reusable — no business logic.**
5. **Reuse existing architecture whenever possible before adding new abstractions.**
6. **Avoid unnecessary dependencies — add libraries only when a specific application requires them.**
7. **Add libraries only when a specific application requires them.**

---

## Component Usage Guidelines

### AppText
```tsx
<AppText preset="h1">Heading</AppText>
<AppText preset="body" secondary>Subtitle text</AppText>
<AppText preset="caption" align="center">Footer note</AppText>
```

### AppButton
```tsx
<AppButton label="Submit" onPress={handleSubmit} variant="primary" />
<AppButton label="Cancel" onPress={handleCancel} variant="outline" />
<AppButton label="Saving..." onPress={save} loading={isSaving} />
```

### ScreenContainer
```tsx
<ScreenContainer>
  {/* Screen content */}
</ScreenContainer>

<ScreenContainer scrollable noPadding>
  {/* Scrollable, full-bleed content */}
</ScreenContainer>
```

---

## State Management

```ts
const themeMode = useAppStore(state => state.themeMode);
const toggleTheme = useAppStore(state => state.toggleTheme);
```

---

## Storage

```ts
import { setItem, getItem, removeItem } from '../storage/mmkv';
import { StorageKeys } from '../storage/storageKeys';

setItem(StorageKeys.THEME_MODE, 'dark');
const theme = getItem(StorageKeys.THEME_MODE); // 'dark'
```

---

## Adding New Screens

1. Create `src/screens/MyScreen.tsx`
2. Add the route name to `src/navigation/routes.ts`
3. Add the param type to `src/types/navigation.d.ts`
4. Register the screen in `src/navigation/RootNavigator.tsx`

---

## Adding New App Branches

```bash
git checkout starter-template
git checkout -b feature/my-new-app
```

Then begin development in `feature/my-new-app`.

---

## Last Updated
2026-06-14 — Initial starter template architecture
