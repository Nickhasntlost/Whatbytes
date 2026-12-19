import { Task, TaskInput } from '../entities/Task';
import { TaskRepository } from '../repositories/TaskRepository';

export class UpdateTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(userId: string, taskId: string, input: TaskInput): Promise<Task> {
    return this.repository.updateTask(userId, taskId, input);
  }
}
