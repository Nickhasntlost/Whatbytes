import { Task, TaskInput } from '../entities/Task';
import { TaskRepository } from '../repositories/TaskRepository';

export class CreateTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(userId: string, input: TaskInput): Promise<Task> {
    return this.repository.createTask(userId, input);
  }
}
