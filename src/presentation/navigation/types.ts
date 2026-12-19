import { Task } from '../../domain/entities/Task';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  TaskList: { tab?: 'home' | 'calendar' | 'tasks' } | undefined;
  TaskForm: { task?: Task };
  Profile: undefined;
};
