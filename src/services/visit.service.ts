import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { db } from './firebase';
import { Visit } from '../types/visit';

// Firestore: users/{userId}/visits/{visitId}
const visitsCollection = (userId: string) =>
  collection(db, 'users', userId, 'visits');

function visitToFirestore(visit: Visit) {
  const { id: _id, ...data } = visit;
  return data;
}

export async function fetchVisitsForUser(userId: string): Promise<Visit[]> {
  const visitsQuery = query(visitsCollection(userId), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(visitsQuery);

  return snapshot.docs.map((visitDoc) => ({
    ...(visitDoc.data() as Omit<Visit, 'id'>),
    id: visitDoc.id,
  }));
}

export async function saveVisitForUser(userId: string, visit: Visit): Promise<void> {
  const visitRef = doc(visitsCollection(userId), visit.id);
  await setDoc(visitRef, visitToFirestore(visit));
}

export async function updateVisitForUser(
  userId: string,
  visitId: string,
  patch: Partial<Visit>
): Promise<void> {
  const { id: _id, ...data } = patch;
  const visitRef = doc(visitsCollection(userId), visitId);
  await updateDoc(visitRef, data);
}

export async function removeVisitForUser(userId: string, visitId: string): Promise<void> {
  const visitRef = doc(visitsCollection(userId), visitId);
  await deleteDoc(visitRef);
}
