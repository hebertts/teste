import AsyncStorage from '@react-native-async-storage/async-storage';
import { getAuth, getReactNativePersistence, initializeAuth } from '@firebase/auth';
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBpTKvY4n3Pr6MnMnMyU8MKA8GDvNkf4K8',
  authDomain: 'app-visitas-5ac25.firebaseapp.com',
  projectId: 'app-visitas-5ac25',
  storageBucket: 'app-visitas-5ac25.firebasestorage.app',
  messagingSenderId: '1000906099897',
  appId: '1:1000906099897:web:7d24829b052458298a5f68',
};

const app = initializeApp(firebaseConfig);

function createAuth() {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
}

export const auth = createAuth();
export const db = getFirestore(app);
export default app;
