import { Task } from '../entities/Task';
import { TaskRepository } from '../repositories/TaskRepository';

export class GetTasks {
  constructor(private readonly repository: TaskRepository) {}

  execute(userId: string): Promise<Task[]> {
    return this.repository.getTasks(userId);
  }
}
