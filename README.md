# Whatbytes Task Manager

A React Native task manager for gig workers, built with Expo and TypeScript.

## Features

- Firebase email/password registration and login
- Persistent authenticated sessions
- Auth-gated navigation
- Create, view, edit, and delete tasks
- Task title, description, due date, priority, and completion status
- Mark tasks complete or incomplete
- Combined priority and status filters
- Sorting by due date, earliest first
- Pull-to-refresh
- Per-user Firestore task storage

## Tech stack

- Expo managed workflow
- React Native with TypeScript strict mode
- Firebase Authentication and Firestore
- Zustand state management
- React Navigation native stack
- React Native Paper

Zustand is used in place of Bloc/Riverpod because those are Flutter libraries. It follows the same clean architecture layering used for state and use-case separation.

## Setup

1. Install Node.js and Expo Go on an Android or iOS device.
2. From the project directory, install dependencies:

```powershell
npm install
```

3. Start Expo:

```powershell
npx expo start --clear
```

4. Scan the QR code with Expo Go.

## Firebase console setup

1. Create a Firebase project in the Firebase Console.
2. Open **Authentication**, select **Get started**, and enable **Email/Password**.
3. Open **Firestore Database** and create a database.
4. Open **Project settings** and register a Web app.
5. Copy the Firebase Web configuration values.
6. Add those values to `.env` using the keys listed below.
7. Publish the Firestore rules from `firestore.rules`.

## Environment variables

Copy `.env.example` to `.env`, then fill in the values:

```text
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=
EXPO_PUBLIC_FIREBASE_PROJECT_ID=
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID=
```

`.env` is excluded by `.gitignore` and must not be committed. Commit `.env.example` with empty values instead.

## Firestore data model

Each task is stored at:

```text
users/{uid}/tasks/{taskId}
```

Fields:

```text
title: string
description: string
dueDate: Timestamp
priority: "low" | "medium" | "high"
completed: boolean
createdAt: Timestamp
updatedAt: Timestamp
```

## Architecture

The app uses three layers:

- `src/domain`: entities, repository interfaces, and use cases
- `src/data`: Firebase implementation, mappers, and repositories
- `src/presentation`: screens, components, Zustand stores, and navigation
- `src/core`: dependency wiring, validators, constants, and error mapping

Dependencies point inward: presentation calls stores, stores call use cases, use cases call repository interfaces, and data repositories implement those interfaces.

## Filtering and sorting

The app fetches all tasks for the logged-in user and applies priority and status filters together on the client. Visible tasks are sorted by `dueDate` from earliest to latest, so no Firestore composite index is required.

## Submission

Reply All to the submission email with:

- GitHub repository link
- APK or Expo link
- Demo video
- Resume attachment
# Whatbytes
