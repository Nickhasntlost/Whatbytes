import { create } from 'zustand';

import { taskUseCases } from '../../core/di';
import { Task, TaskInput, TaskPriority } from '../../domain/entities/Task';

export type PriorityFilter = 'all' | TaskPriority;
export type StatusFilter = 'all' | 'completed' | 'incomplete';

export interface TaskFilters {
  priority: PriorityFilter;
  status: StatusFilter;
}

interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  filters: TaskFilters;
  fetchTasks: (userId: string) => Promise<void>;
  addTask: (userId: string, input: TaskInput) => Promise<boolean>;
  editTask: (userId: string, taskId: string, input: TaskInput) => Promise<boolean>;
  removeTask: (userId: string, taskId: string) => Promise<void>;
  toggleComplete: (userId: string, taskId: string, completed: boolean) => Promise<void>;
  setFilters: (filters: Partial<TaskFilters>) => void;
  clearError: () => void;
}

function friendlyTaskError(error: unknown): string {
  return error instanceof Error ? error.message : 'Could not complete the task action.';
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loading: false,
  error: null,
  filters: {
    priority: 'all',
    status: 'all',
  },

  fetchTasks: async (userId) => {
    set({ loading: true, error: null });
    try {
      const tasks = await taskUseCases.getTasks.execute(userId);
      set({ tasks, loading: false });
    } catch (error) {
      set({ error: friendlyTaskError(error), loading: false });
    }
  },

  addTask: async (userId, input) => {
    set({ loading: true, error: null });
    try {
      const task = await taskUseCases.createTask.execute(userId, input);
      set((state) => ({ tasks: [...state.tasks, task], loading: false }));
      return true;
    } catch (error) {
      set({ error: friendlyTaskError(error), loading: false });
      return false;
    }
  },

  editTask: async (userId, taskId, input) => {
    set({ loading: true, error: null });
    try {
      const task = await taskUseCases.updateTask.execute(userId, taskId, input);
      set((state) => ({
        tasks: state.tasks.map((item) => (item.id === taskId ? task : item)),
        loading: false,
      }));
      return true;
    } catch (error) {
      set({ error: friendlyTaskError(error), loading: false });
      return false;
    }
  },

  removeTask: async (userId, taskId) => {
    set({ loading: true, error: null });
    try {
      await taskUseCases.deleteTask.execute(userId, taskId);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== taskId),
        loading: false,
      }));
    } catch (error) {
      set({ error: friendlyTaskError(error), loading: false });
    }
  },

  toggleComplete: async (userId, taskId, completed) => {
    set({ error: null });
    try {
      await taskUseCases.toggleTask.execute(userId, taskId, completed);
      set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === taskId ? { ...task, completed, updatedAt: new Date() } : task,
        ),
      }));
    } catch (error) {
      set({ error: friendlyTaskError(error) });
    }
  },

  setFilters: (filters) => {
    set((state) => ({ filters: { ...state.filters, ...filters } }));
  },

  clearError: () => set({ error: null }),
}));

export function selectVisibleTasks(state: {
  tasks: Task[];
  filters: TaskFilters;
}): Task[] {
  const filtered = state.tasks.filter((task) => {
    const matchesPriority =
      state.filters.priority === 'all' || task.priority === state.filters.priority;
    const matchesStatus =
      state.filters.status === 'all' ||
      (state.filters.status === 'completed' && task.completed) ||
      (state.filters.status === 'incomplete' && !task.completed);

    return matchesPriority && matchesStatus;
  });

  return [...filtered].sort((first, second) =>
    first.dueDate.getTime() - second.dueDate.getTime(),
  );
}
