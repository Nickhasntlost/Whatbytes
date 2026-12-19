import AsyncStorage from '@react-native-async-storage/async-storage';
import { FirebaseApp, getApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth, Persistence } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';

interface ReactNativeAuthModule {
  initializeAuth(app: FirebaseApp, dependencies: { persistence: Persistence }): Auth;
  getReactNativePersistence(storage: typeof AsyncStorage): Persistence;
}

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const reactNativeAuth = require('@firebase/auth') as ReactNativeAuthModule;

let auth: Auth;
try {
  auth = reactNativeAuth.initializeAuth(app, {
    persistence: reactNativeAuth.getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

export const db: Firestore = getFirestore(app);
export { app, auth };
