import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
  Timestamp,
} from 'firebase/firestore';

import { db } from '../firebase/firebaseConfig';
import { mapFirestoreTask } from '../mappers/taskMapper';
import { Task, TaskInput } from '../../domain/entities/Task';
import { TaskRepository } from '../../domain/repositories/TaskRepository';

export class FirestoreTaskRepository implements TaskRepository {
  private taskCollection(userId: string) {
    return collection(db, 'users', userId, 'tasks');
  }

  async getTasks(userId: string): Promise<Task[]> {
    const snapshot = await getDocs(this.taskCollection(userId));
    return snapshot.docs.map((document) => mapFirestoreTask(document.id, document.data()));
  }

  async createTask(userId: string, input: TaskInput): Promise<Task> {
    const taskRef = doc(this.taskCollection(userId));
    const now = Timestamp.fromDate(new Date());

    await setDoc(taskRef, {
      title: input.title,
      description: input.description,
      dueDate: Timestamp.fromDate(input.dueDate),
      priority: input.priority,
      completed: input.completed ?? false,
      createdAt: now,
      updatedAt: now,
    });

    return {
      id: taskRef.id,
      title: input.title,
      description: input.description,
      dueDate: input.dueDate,
      priority: input.priority,
      completed: input.completed ?? false,
      createdAt: now.toDate(),
      updatedAt: now.toDate(),
    };
  }

  async updateTask(userId: string, taskId: string, input: TaskInput): Promise<Task> {
    const taskRef = doc(db, 'users', userId, 'tasks', taskId);
    await updateDoc(taskRef, {
      title: input.title,
      description: input.description,
      dueDate: Timestamp.fromDate(input.dueDate),
      priority: input.priority,
      completed: input.completed ?? false,
      updatedAt: serverTimestamp(),
    });

    const snapshot = await getDoc(taskRef);
    if (!snapshot.exists()) {
      throw new Error('Task could not be found after updating.');
    }
    return mapFirestoreTask(snapshot.id, snapshot.data());
  }

  async deleteTask(userId: string, taskId: string): Promise<void> {
    await deleteDoc(doc(db, 'users', userId, 'tasks', taskId));
  }

  async toggleTask(userId: string, taskId: string, completed: boolean): Promise<void> {
    await updateDoc(doc(db, 'users', userId, 'tasks', taskId), {
      completed,
      updatedAt: serverTimestamp(),
    });
  }
}
