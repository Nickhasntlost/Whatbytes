import { FirebaseAuthRepository } from '../data/repositories/FirebaseAuthRepository';
import { FirestoreTaskRepository } from '../data/repositories/FirestoreTaskRepository';
import { Login } from '../domain/usecases/login';
import { Logout } from '../domain/usecases/logout';
import { Register } from '../domain/usecases/register';
import { GetTasks } from '../domain/usecases/getTasks';
import { CreateTask } from '../domain/usecases/createTask';
import { UpdateTask } from '../domain/usecases/updateTask';
import { DeleteTask } from '../domain/usecases/deleteTask';
import { ToggleTask } from '../domain/usecases/toggleTask';

const authRepository = new FirebaseAuthRepository();
const taskRepository = new FirestoreTaskRepository();

export const authUseCases = {
  login: new Login(authRepository),
  register: new Register(authRepository),
  logout: new Logout(authRepository),
  repository: authRepository,
};

export const taskUseCases = {
  getTasks: new GetTasks(taskRepository),
  createTask: new CreateTask(taskRepository),
  updateTask: new UpdateTask(taskRepository),
  deleteTask: new DeleteTask(taskRepository),
  toggleTask: new ToggleTask(taskRepository),
};
