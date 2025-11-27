import type {
  LoginCredentials,
  SignupCredentials,
  AuthUser,
  Session,
} from '@/types/auth';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY_USERS = 'property_users';
const STORAGE_KEY_SESSIONS = 'property_sessions';

// Helper to get users from localStorage
const getUsers = (): Record<string, AuthUser & { password: string }> => {
  if (typeof window === 'undefined') return {};
  const users = localStorage.getItem(STORAGE_KEY_USERS);
  return users ? JSON.parse(users) : {};
};

// Helper to save users to localStorage
const saveUsers = (users: Record<string, AuthUser & { password: string }>) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
};

// Helper to get sessions from localStorage
const getSessions = (): Record<string, Session> => {
  if (typeof window === 'undefined') return {};
  const sessions = localStorage.getItem(STORAGE_KEY_SESSIONS);
  return sessions ? JSON.parse(sessions) : {};
};

// Helper to save sessions to localStorage
const saveSessions = (sessions: Record<string, Session>) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify(sessions));
};

export const mockAuthService = {
  async signup(credentials: SignupCredentials): Promise<AuthUser> {
    const users = getUsers();
    
    if (users[credentials.email]) {
      throw new Error('User already exists');
    }

    const uid = uuidv4();
    const newUser: AuthUser = {
      uid,
      email: credentials.email,
      emailVerified: false,
      displayName: credentials.displayName || null,
      photoURL: null,
      phoneNumber: credentials.phoneNumber || null,
      createdAt: new Date(),
      lastLoginAt: new Date(),
      mfaEnabled: false,
      mfaMethods: [],
      accountStatus: 'active',
      loginAttempts: 0,
    };

    users[credentials.email] = {
      ...newUser,
      password: credentials.password,
    };

    saveUsers(users);
    return newUser;
  },

  async login(credentials: LoginCredentials): Promise<{ user: AuthUser; session: Session }> {
    const users = getUsers();
    const user = users[credentials.email];

    if (!user || user.password !== credentials.password) {
      throw new Error('Invalid email or password');
    }

    // Create session
    const sessionId = uuidv4();
    const session: Session = {
      sessionId,
      id: sessionId,
      userId: user.uid,
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      lastActivityAt: new Date(),
      ipAddress: '127.0.0.1',
      isActive: true,
      deviceInfo: {
        userAgent: navigator.userAgent,
        browser: 'Chrome',
        os: 'Windows',
        device: 'Desktop',
        isMobile: false,
      },
    };

    const sessions = getSessions();
    sessions[sessionId] = session;
    saveSessions(sessions);

    // Update last login
    user.lastLoginAt = new Date();
    saveUsers(users);

    // Return user without password
    const { password, ...safeUser } = user;
    return { user: safeUser, session };
  },

  async logout(sessionId?: string): Promise<void> {
    if (!sessionId) return;
    
    const sessions = getSessions();
    if (sessions[sessionId]) {
      sessions[sessionId].isActive = false;
      saveSessions(sessions);
    }
  },

  async getCurrentUser(sessionId: string): Promise<AuthUser | null> {
    const sessions = getSessions();
    const session = sessions[sessionId];

    if (!session || !session.isActive || new Date(session.expiresAt) < new Date()) {
      return null;
    }

    const users = getUsers();
    // Find user by ID
    const userEntry = Object.values(users).find(u => u.uid === session.userId);
    
    if (!userEntry) return null;

    const { password, ...safeUser } = userEntry;
    return safeUser;
  }
};
