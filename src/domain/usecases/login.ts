import { AuthRepository } from '../repositories/AuthRepository';
import { User } from '../entities/User';

export interface LoginUseCase {
  execute(email: string, password: string): Promise<User>;
}

export class Login implements LoginUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(email: string, password: string): Promise<User> {
    return this.authRepository.login(email, password);
  }
}
