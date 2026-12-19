import { DocumentData, Timestamp } from 'firebase/firestore';

import { Task, TaskPriority } from '../../domain/entities/Task';

function timestampToDate(value: Timestamp | Date | undefined): Date {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value instanceof Date) {
    return value;
  }
  return new Date();
}

export function mapFirestoreTask(id: string, data: DocumentData): Task {
  const priority: TaskPriority =
    data.priority === 'low' || data.priority === 'high' ? data.priority : 'medium';

  return {
    id,
    title: typeof data.title === 'string' ? data.title : '',
    description: typeof data.description === 'string' ? data.description : '',
    dueDate: timestampToDate(data.dueDate),
    priority,
    completed: data.completed === true,
    createdAt: timestampToDate(data.createdAt),
    updatedAt: timestampToDate(data.updatedAt),
  };
}
