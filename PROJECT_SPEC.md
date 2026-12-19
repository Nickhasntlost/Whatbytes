# PROJECT_SPEC.md

## App
Task management app for gig workers (React Native intern assignment for Whatbytes).

## Requirements

### 1. Authentication
- Register and login with Firebase Auth (email/password).
- Show clear error messages for invalid credentials.
- Logout.
- Auth-gated navigation: logged out users see Login/Register, logged in users see Tasks.
- Session persists across restarts.

### 2. Task management
- Create, edit, delete, view tasks.
- Fields:
  - `title` (string, required)
  - `description` (string, optional)
  - `dueDate` (date)
  - `priority` ("low" | "medium" | "high")
  - `completed` (boolean, default false)
- Toggle complete/incomplete from the list and from the detail/edit screen.
- Store in Firestore under the logged-in user.

### 3. Filtering and sorting
- Filter by priority: all / low / medium / high.
- Filter by status: all / completed / incomplete.
- Filters work together.
- List sorted by due date, earliest to latest.

### 4. UI (basic for now, polish later)
- Screens: Login, Register, Task List, Add/Edit Task.
- Task list shows title, due date, priority, completed state.
- Material Design via React Native Paper.
- Proper padding and spacing, works on Android and iOS.

## Data model (Firestore)
Collection path: `users/{uid}/tasks/{taskId}`
```
{
  title: string,
  description: string,
  dueDate: Timestamp,
  priority: "low" | "medium" | "high",
  completed: boolean,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Implementation notes
- Fetch all of the user's tasks, then **filter and sort on the client**. This avoids Firestore composite index setup.
- Use a date picker (`@react-native-community/datetimepicker`) for due date.
- Firestore rules: a user can only access `users/{their uid}/**`.

## Out of scope
Push notifications, offline sync, social login, dark mode, animations, tests (unless time remains).

## Submission (for the README)
Reply All to the email, with the GitHub link, an APK or Expo link, a demo video, and the resume attached.
Note in README: the email mentioned Bloc/Riverpod (Flutter libraries), so Zustand was used with the same clean architecture layering.
