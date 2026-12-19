# Whatbytes Task Manager

A React Native task management mobile application for gig workers, built with **Expo**, **TypeScript (strict mode)**, **Firebase (Authentication + Firestore)**, **Zustand**, and **Clean Architecture**.

---

## Features

### Authentication & Session
- Email and password registration and sign-in with **Firebase Authentication**
- Persistent authenticated sessions across app restarts via `AsyncStorage`
- Auth-gated navigation (`AuthNavigator` when signed out, `AppNavigator` when signed in)
- Form validation (valid email format, minimum 6-character password)
- Friendly error messages mapped from Firebase error codes (`wrong-password`, `invalid-credential`, `user-not-found`, `email-already-in-use`, `weak-password`, `invalid-email`, `network-request-failed`, `too-many-requests`)
- Logout from the Profile screen

### Task Management
- Create, view, edit, and delete tasks stored per user in **Cloud Firestore** (`users/{uid}/tasks/{taskId}`)
- Task fields:
  - `title` (required)
  - `description` (optional)
  - `dueDate` (date selected via 7-day strip or native `@react-native-community/datetimepicker`)
  - `priority` (`low` | `medium` | `high`)
  - `completed` (`boolean`)
- Toggle complete/incomplete directly from the task list checkbox or inside the edit bottom sheet
- Pull-to-refresh on the task list and confirmation prompt before deleting a task

### Filtering & Sorting
- Filter by **Status**: `All`, `Active` (incomplete), `Done` (completed)
- Filter by **Priority**: `High`, `Medium`, `Low`
- Status and priority filters combine seamlessly
- Visible tasks are always sorted by `dueDate` ascending (earliest to latest)

### UI & Motion
- **Warm Paper** design system (`#F5F3EE` surface, `#FAF9F6` cards, `#23221F` primary ink) with `Inter` and `Caveat` typography
- Custom hand-drawn vector doodles (`react-native-svg`) and misty mountain weekly progress banner (`completed / total` tasks)
- Animated startup splash (`AppIntroSplash`), staggered task list entrance, checkbox spring pop, progress bar fill, and modal bottom-sheet transitions
- Dedicated **Profile** screen with completion/active metrics, filter shortcuts, and logout

---

## Tech Stack

- **Framework:** Expo (`~58.1.4`) + React Native (`0.88.2`) + TypeScript (`~6.0.3`, strict mode)
- **State Management:** Zustand (`^5.1.0`)
  > **Note:** The assignment prompt mentions Bloc/Riverpod (Flutter state management libraries). In React Native, **Zustand** is used with the same clean-architecture separation—UI components call Zustand stores, stores invoke domain use cases, and use cases call repository interfaces.
- **Backend & Persistence:** Firebase (`^13.5.1` — Auth & Firestore) + `@react-native-async-storage/async-storage` (`2.2.0`)
- **Navigation:** `@react-navigation/native` + `@react-navigation/native-stack`
- **UI & Assets:** `react-native-paper`, `react-native-svg`, `@expo/vector-icons`, `@expo-google-fonts/inter`, `@expo-google-fonts/caveat`, `@react-native-community/datetimepicker`

---

## Architecture

The codebase follows **Clean Architecture** in three layers where dependencies point inward only (`presentation -> domain <- data`):

```text
src/
├── core/
│   ├── di.ts                          # Wires repositories into use cases
│   ├── errors/mapFirebaseError.ts     # Maps Firebase error codes to user-friendly messages
│   └── utils/validators.ts            # Email and password validation helpers
├── domain/                            # Pure TypeScript (no React or Firebase imports)
│   ├── entities/
│   │   ├── Task.ts
│   │   └── User.ts
│   ├── repositories/
│   │   ├── AuthRepository.ts
│   │   └── TaskRepository.ts
│   └── usecases/
│       ├── createTask.ts
│       ├── deleteTask.ts
│       ├── getTasks.ts
│       ├── login.ts
│       ├── logout.ts
│       ├── register.ts
│       ├── toggleTask.ts
│       └── updateTask.ts
├── data/                              # Implements domain repository interfaces
│   ├── firebase/firebaseConfig.ts     # Initializes Firebase App, Auth persistence, Firestore
│   ├── mappers/taskMapper.ts          # Maps Firestore documents <-> Task entities
│   └── repositories/
│       ├── FirebaseAuthRepository.ts
│       └── FirestoreTaskRepository.ts
└── presentation/                      # Screens, components, Zustand stores, navigation
    ├── theme.ts                       # Warm Paper palette, spacing, radii, typography
    ├── store/
    │   ├── authStore.ts
    │   └── taskStore.ts               # Includes selectVisibleTasks (filter + dueDate sort)
    ├── navigation/
    │   ├── AppNavigator.tsx
    │   ├── AuthNavigator.tsx
    │   └── types.ts
    ├── components/
    │   ├── AppHeader.tsx
    │   ├── AppIntroSplash.tsx
    │   ├── BottomNavBar.tsx
    │   ├── Doodles.tsx
    │   ├── ErrorText.tsx
    │   ├── FadeInView.tsx
    │   ├── FilterBar.tsx
    │   ├── FormField.tsx
    │   ├── ScalePressable.tsx
    │   ├── TaskItem.tsx
    │   └── UserAvatar.tsx
    └── screens/
        ├── LoginScreen.tsx
        ├── RegisterScreen.tsx
        ├── TaskListScreen.tsx
        ├── TaskFormScreen.tsx
        └── ProfileScreen.tsx
```

---

## Firestore Data Model & Security Rules

Each task is stored under the authenticated user's collection:

```text
users/{uid}/tasks/{taskId}
```

Document fields:

```text
title: string
description: string
dueDate: Timestamp
priority: "low" | "medium" | "high"
completed: boolean
createdAt: Timestamp
updatedAt: Timestamp
```

Security rules in [firestore.rules](firestore.rules) restrict read/write access so users can only access their own documents:

```text
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, create, update, delete: if request.auth != null
        && request.auth.uid == userId;
    }
  }
}
```

### Client-Side Filtering & Sorting
Tasks for the signed-in user are fetched once and filtered (`priority` + `status`) and sorted (`dueDate` ascending) via `selectVisibleTasks` in `src/presentation/store/taskStore.ts`. This avoids requiring custom Firestore composite indexes.

---

## Setup & Running Locally

### 1. Prerequisites
- Node.js (LTS)
- Expo Go app on an Android or iOS device (or Android Emulator / iOS Simulator)

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Firebase
1. Create a project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create a **Cloud Firestore** database and publish the rules from `firestore.rules`.
4. Register a **Web app** in Project Settings and copy its config keys.
5. Create `.env` from `.env.example`:

```bash
cp .env.example .env
```

Fill in your values in `.env`:

```env
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

> `.env` is ignored by `.gitignore` and must never be committed.

### 4. Start the App
```bash
npx expo start --clear
```

Scan the QR code in Expo Go or press `a` / `i` to open on an emulator/simulator.

---

## Type Checking & Building Android APK

### TypeScript Check
```bash
npx tsc --noEmit
```

### Local Android Release APK
With the Android SDK and JDK configured:

```bash
npx expo prebuild --platform android
cd android
./gradlew assembleRelease
```

The release APK is generated at `android/app/build/outputs/apk/release/app-release.apk`.
