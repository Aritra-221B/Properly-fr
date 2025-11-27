'use server';

import { AuthUser, LoginCredentials, SignupCredentials } from '@/types/auth';
import { addUser, findUserByEmail } from '@/lib/mock-db';
import { createSession, deleteSession, getSession } from '@/lib/session';
import { v4 as uuidv4 } from 'uuid';
import { DEMO_USER } from '@/lib/auth/constants';

export async function loginAction(credentials: LoginCredentials) {
  const { email, password } = credentials;

  // Demo credentials check
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    const demoUser: AuthUser = {
      uid: DEMO_USER.id,
      email: DEMO_USER.email,
      emailVerified: true,
      displayName: DEMO_USER.name,
      phoneNumber: null,
      photoURL: null,
      createdAt: new Date(),
      lastLoginAt: new Date(),
      mfaEnabled: false,
      mfaMethods: [],
      accountStatus: 'active',
      loginAttempts: 0,
    };

    // Add to mock DB if not exists
    if (!findUserByEmail(email)) {
      addUser(demoUser);
    }

    await createSession(demoUser);
    return { success: true, user: demoUser };
  }

  // Check against in-memory users
  const user = findUserByEmail(email);

  if (user) {
    // Allow login for any existing user (mock password check)
    await createSession(user);
    return { success: true, user };
  }

  return { success: false, error: 'Invalid credentials' };
}

export async function signupAction(credentials: SignupCredentials) {
  const { email, displayName } = credentials;

  if (findUserByEmail(email)) {
    return { success: false, error: 'User already exists' };
  }

  const newUser: AuthUser = {
    uid: uuidv4(),
    email,
    emailVerified: false,
    displayName: displayName || email.split('@')[0],
    phoneNumber: null,
    photoURL: null,
    createdAt: new Date(),
    lastLoginAt: new Date(),
    mfaEnabled: false,
    mfaMethods: [],
    accountStatus: 'active',
    loginAttempts: 0,
  };

  addUser(newUser);
  await createSession(newUser);
  return { success: true, user: newUser };
}

export async function logoutAction() {
  await deleteSession();
  return { success: true };
}

export async function getSessionAction() {
  const sessionUser = await getSession();

  if (!sessionUser || !sessionUser.email) {
    return null;
  }

  // Check if user exists in in-memory store
  let user = findUserByEmail(sessionUser.email);

  if (!user) {
    // User not found in memory (server restarted)
    // For demo user, re-add them to memory since they're a permanent fixture
    if (sessionUser.email === DEMO_USER.email) {
      const demoUser: AuthUser = {
        uid: DEMO_USER.id,
        email: DEMO_USER.email,
        emailVerified: true,
        displayName: DEMO_USER.name,
        phoneNumber: null,
        photoURL: null,
        createdAt: new Date(),
        lastLoginAt: new Date(),
        mfaEnabled: false,
        mfaMethods: [],
        accountStatus: 'active',
        loginAttempts: 0,
      };
      addUser(demoUser);
      return demoUser;
    }

    // For other users created via signup, invalidate session on restart
    await deleteSession();
    return null;
  }

  return user;
}