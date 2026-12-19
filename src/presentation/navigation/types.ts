import { Task } from '../../domain/entities/Task';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppStackParamList = {
  TaskList: undefined;
  TaskForm: { task?: Task };
};
