# AGENTS.md: Rules for the Coding AI

You are building a React Native task manager app for gig workers. Read `PROJECT_SPEC.md` and `ARCHITECTURE.md` before writing any code.

## Priority
1. **Working first.** Every required feature must work end to end. UI polish comes later.
2. Clean, readable code in the layered structure from `ARCHITECTURE.md`.
3. Nothing extra. Do not add features that are not in the spec.

## Stack (fixed, do not change)
- Expo (managed workflow) + TypeScript (strict mode)
- Firebase Auth (email/password) + Firestore
- Zustand for state management
- React Navigation (native stack)
- React Native Paper (use default components, minimal styling for now)
- No other state or UI libraries unless I approve.

## Working rules
- Work in **small steps**. After each step, tell me exactly how to run and test it.
- Order of work: setup, auth, task CRUD, complete toggle, filter and sort, error handling. Do not skip ahead.
- Do not move to the next step until the current one works.
- Never rewrite working files without telling me why.
- If something is ambiguous, pick the simplest option, state your assumption in one line, and continue. Ask me only if blocked.
- Give full file contents with the file path as a heading. No "rest of code here" placeholders.
- List every npm package to install, with the exact command (`npx expo install ...`).

## Code rules
- TypeScript only. No `any`. Define types in `domain/`.
- UI components never call Firebase directly. They call the store, the store calls use cases, use cases call repositories.
- Handle loading and error states for every async action.
- Convert Firebase error codes to friendly messages (wrong password, user not found, email in use, weak password, invalid email, network error).
- Validate forms before submitting (title required, valid email, password min 6 chars).
- Keep files small and single-purpose.

## Security
- Firebase config goes in `.env` via `EXPO_PUBLIC_*` variables. Commit `.env.example`, never `.env`.
- Add `.env` to `.gitignore`.
- Give me Firestore security rules so users can only read and write their own tasks.

## Definition of done (check before saying "finished")
- [ ] Register, login, logout work. Wrong credentials show a clear error.
- [ ] Session persists after app restart.
- [ ] Create, edit, delete, view tasks work and save to Firestore.
- [ ] Fields: title, description, due date, priority (low/medium/high).
- [ ] Mark complete/incomplete works.
- [ ] Filter by priority and by status works, and they combine.
- [ ] List is sorted by due date, earliest first.
- [ ] Each user sees only their own tasks.
- [ ] No TypeScript errors, app runs on Android via Expo Go.
- [ ] README written (setup, Firebase steps, architecture, features).
