import { TaskRepository } from '../repositories/TaskRepository';

export class DeleteTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(userId: string, taskId: string): Promise<void> {
    return this.repository.deleteTask(userId, taskId);
  }
}
