# ARCHITECTURE.md

Clean architecture in three layers. Dependencies point inward only: presentation -> domain <- data.

## Folder structure
```
src/
  domain/
    entities/        # Task.ts, User.ts (plain types)
    repositories/    # AuthRepository.ts, TaskRepository.ts (interfaces)
    usecases/        # login, register, logout, createTask, updateTask,
                     # deleteTask, toggleTask, getTasks
  data/
    firebase/        # firebaseConfig.ts (init app, auth, db)
    repositories/    # FirebaseAuthRepository.ts, FirestoreTaskRepository.ts
    mappers/         # Firestore doc <-> Task entity
  presentation/
    store/           # authStore.ts, taskStore.ts (Zustand)
    screens/         # LoginScreen, RegisterScreen, TaskListScreen, TaskFormScreen
    components/      # TaskItem, FilterBar, PriorityPicker, ErrorText
    navigation/      # AppNavigator.tsx, AuthNavigator, types
  core/
    errors/          # mapFirebaseError.ts
    utils/           # date helpers, validators
    constants/
App.tsx
```

## Layer responsibilities
- **domain**: pure TypeScript. No React, no Firebase imports.
- **data**: implements the domain repository interfaces using Firebase.
- **presentation**: React screens and Zustand stores. Stores call use cases only.

## Flow example (create task)
`TaskFormScreen` -> `taskStore.addTask()` -> `createTask` use case -> `TaskRepository` interface -> `FirestoreTaskRepository` -> Firestore

## State (Zustand)
- `authStore`: `user`, `loading`, `error`, `login()`, `register()`, `logout()`, `initAuthListener()`
- `taskStore`: `tasks`, `loading`, `error`, `filters { priority, status }`, `fetchTasks()`, `addTask()`, `editTask()`, `removeTask()`, `toggleComplete()`, `setFilters()`
- Derived selector `selectVisibleTasks`: applies filters, then sorts by `dueDate` ascending.

## Dependency wiring
Create repository instances in one place (e.g. `src/core/di.ts`) and inject them into use cases. Stores import use cases from there.

## Navigation
- `onAuthStateChanged` listener in `authStore.initAuthListener()` runs on app start.
- `AppNavigator` shows the Auth stack when `user` is null, otherwise the App stack.
- Show a splash/loader until the first auth state is known.
