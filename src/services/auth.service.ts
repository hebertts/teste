import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
  updateProfile,
  User as FirebaseUser,
  verifyBeforeUpdateEmail,
} from '@firebase/auth';
import { auth } from './firebase';
import { User } from '../types/visit';

export function mapFirebaseUser(user: FirebaseUser): User {
  return {
    id: user.uid,
    name: user.displayName ?? 'Agente',
    email: user.email ?? '',
    avatarUri: user.photoURL ?? undefined,
  };
}

export function getAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    typeof (error as { code: string }).code === 'string'
      ? (error as { code: string }).code
      : '';

  switch (code) {
    case 'auth/invalid-email':
      return 'Email inválido.';
    case 'auth/user-disabled':
      return 'Esta conta foi desativada.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email ou senha incorretos.';
    case 'auth/email-already-in-use':
      return 'Este email já está cadastrado.';
    case 'auth/weak-password':
      return 'A senha deve ter pelo menos 6 caracteres.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas. Tente novamente em instantes.';
    case 'auth/network-request-failed':
      return 'Sem conexão. Verifique sua internet.';
    case 'auth/requires-recent-login':
      return 'Sessão expirada. Entre novamente para concluir esta ação.';
    case 'auth/missing-password':
      return 'Informe a senha.';
    case 'auth/operation-not-allowed':
      return 'Operação não permitida. Contate o suporte.';
    default:
      return 'Não foi possível concluir a operação. Tente novamente.';
  }
}

export async function registerWithEmail(
  name: string,
  email: string,
  password: string
): Promise<User> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);

  if (!credential.user) {
    throw new Error('Erro ao criar conta.');
  }

  await updateProfile(credential.user, {
    displayName: name,
  });

  return mapFirebaseUser(credential.user);
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email, password);

  if (!credential.user) {
    throw new Error('Erro ao autenticar.');
  }

  return mapFirebaseUser(credential.user);
}

export async function logoutFirebase(): Promise<void> {
  await signOut(auth);
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

async function reauthenticate(currentPassword: string): Promise<FirebaseUser> {
  const currentUser = auth.currentUser;

  if (!currentUser || !currentUser.email) {
    throw new Error('Usuário não autenticado.');
  }

  const credential = EmailAuthProvider.credential(currentUser.email, currentPassword);
  await reauthenticateWithCredential(currentUser, credential);

  return currentUser;
}

export async function changePassword(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  const currentUser = await reauthenticate(currentPassword);
  await updatePassword(currentUser, newPassword);
}

export async function updateDisplayName(name: string): Promise<User> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error('Usuário não autenticado.');
  }

  await updateProfile(currentUser, { displayName: name });

  return mapFirebaseUser(currentUser);
}

export async function requestEmailChange(
  currentPassword: string,
  newEmail: string
): Promise<void> {
  const currentUser = await reauthenticate(currentPassword);
  await verifyBeforeUpdateEmail(currentUser, newEmail);
}
