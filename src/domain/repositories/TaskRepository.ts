import { Task, TaskInput } from '../entities/Task';

export interface TaskRepository {
  getTasks(userId: string): Promise<Task[]>;
  createTask(userId: string, input: TaskInput): Promise<Task>;
  updateTask(userId: string, taskId: string, input: TaskInput): Promise<Task>;
  deleteTask(userId: string, taskId: string): Promise<void>;
  toggleTask(userId: string, taskId: string, completed: boolean): Promise<void>;
}
