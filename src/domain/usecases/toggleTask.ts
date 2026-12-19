import { TaskRepository } from '../repositories/TaskRepository';

export class ToggleTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(userId: string, taskId: string, completed: boolean): Promise<void> {
    return this.repository.toggleTask(userId, taskId, completed);
  }
}
