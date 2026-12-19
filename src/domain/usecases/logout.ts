import { AuthRepository } from '../repositories/AuthRepository';

export interface LogoutUseCase {
  execute(): Promise<void>;
}

export class Logout implements LogoutUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(): Promise<void> {
    return this.authRepository.logout();
  }
}
