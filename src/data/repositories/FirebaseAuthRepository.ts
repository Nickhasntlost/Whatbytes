import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';

import { auth } from '../firebase/firebaseConfig';
import { mapFirebaseError } from '../../core/errors/mapFirebaseError';
import { User } from '../../domain/entities/User';
import { AuthRepository } from '../../domain/repositories/AuthRepository';

function toUser(firebaseUser: FirebaseUser): User {
  return {
    uid: firebaseUser.uid,
    email: firebaseUser.email ?? '',
  };
}

export class FirebaseAuthRepository implements AuthRepository {
  async login(email: string, password: string): Promise<User> {
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      return toUser(credential.user);
    } catch (error) {
      throw new Error(mapFirebaseError(error));
    }
  }

  async register(email: string, password: string): Promise<User> {
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      return toUser(credential.user);
    } catch (error) {
      throw new Error(mapFirebaseError(error));
    }
  }

  async logout(): Promise<void> {
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error(mapFirebaseError(error));
    }
  }

  observeUser(callback: (user: User | null) => void): () => void {
    return onAuthStateChanged(auth, (firebaseUser) => {
      callback(firebaseUser ? toUser(firebaseUser) : null);
    });
  }
}
