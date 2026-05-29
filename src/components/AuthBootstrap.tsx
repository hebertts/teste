import { onAuthStateChanged } from '@firebase/auth';
import { useEffect } from 'react';
import { auth } from '../services/firebase';
import { useAuthStore } from '../store/auth.store';

export function AuthBootstrap() {
  const syncFromFirebase = useAuthStore((state) => state.syncFromFirebase);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, syncFromFirebase);
    return unsubscribe;
  }, [syncFromFirebase]);

  return null;
}
