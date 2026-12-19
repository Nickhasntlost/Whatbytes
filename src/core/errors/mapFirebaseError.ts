interface FirebaseErrorLike {
  code?: string;
  message?: string;
}

export function mapFirebaseError(error: unknown): string {
  const firebaseError = error as FirebaseErrorLike;

  switch (firebaseError.code) {
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'The email or password is incorrect.';
    case 'auth/user-not-found':
      return 'No account was found with this email.';
    case 'auth/email-already-in-use':
      return 'An account already exists with this email.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/invalid-email':
      return 'Enter a valid email address.';
    case 'auth/network-request-failed':
      return 'Network error. Check your internet connection.';
    case 'auth/too-many-requests':
      return 'Too many attempts. Please wait and try again.';
    default:
      return firebaseError.message || 'Something went wrong. Please try again.';
  }
}
