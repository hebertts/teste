import {
  changePassword,
  loginWithEmail,
  logoutFirebase,
  mapFirebaseUser,
  registerWithEmail,
  requestEmailChange,
  sendPasswordReset,
  updateDisplayName,
} from '../services/auth.service';
import { auth } from '../services/firebase';
import { User } from '../types/visit';

export async function apiLogin(email: string, password: string): Promise<User> {
  return loginWithEmail(email, password);
}

export async function apiRegister(name: string, email: string, password: string): Promise<User> {
  return registerWithEmail(name, email, password);
}

export async function apiLogout(): Promise<void> {
  await logoutFirebase();
}

export async function apiGetCurrentUser(): Promise<User> {
  const currentUser = auth.currentUser;

  if (!currentUser) {
    throw new Error('Usuário não autenticado');
  }

  return mapFirebaseUser(currentUser);
}

export async function apiSendPasswordReset(email: string): Promise<void> {
  await sendPasswordReset(email);
}

export async function apiChangePassword(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  await changePassword(currentPassword, newPassword);
}

export async function apiUpdateName(name: string): Promise<User> {
  return updateDisplayName(name);
}

export async function apiRequestEmailChange(
  currentPassword: string,
  newEmail: string
): Promise<void> {
  await requestEmailChange(currentPassword, newEmail);
}
