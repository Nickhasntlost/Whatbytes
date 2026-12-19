import { User } from '../entities/User';
import { AuthRepository } from '../repositories/AuthRepository';

export interface RegisterUseCase {
  execute(email: string, password: string): Promise<User>;
}

export class Register implements RegisterUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(email: string, password: string): Promise<User> {
    return this.authRepository.register(email, password);
  }
}
