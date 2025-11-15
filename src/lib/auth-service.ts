/**
 * Authentication Service
 * Handles user authentication with email/password and Google OAuth
 */

import { UserORM, type UserModel, UserRole } from '@/components/data/orm/orm_user';
import { SessionORM, type SessionModel } from '@/components/data/orm/orm_session';
import { getAuthToken } from '@/sdk/core/auth';

// Initialize ORM instances
const userOrm = UserORM.getInstance();
const sessionOrm = SessionORM.getInstance();

// Session expiry: 30 days
const SESSION_EXPIRY_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Hash password using Web Crypto API
 */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Generate random session token
 */
function generateSessionToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Create a new session for a user
 */
async function createSession(userId: string): Promise<SessionModel> {
  const token = generateSessionToken();
  const expiresAt = new Date(Date.now() + SESSION_EXPIRY_MS).getTime().toString();

  const [session] = await sessionOrm.insertSession([{
    user_id: userId,
    token,
    expires_at: expiresAt,
  } as SessionModel]);

  return session;
}

/**
 * Sign up with email and password
 */
export async function signUpWithEmail(
  email: string,
  password: string,
  displayName: string,
  _businessName?: string
): Promise<{ user: UserModel; session: SessionModel }> {
  // Check if user already exists
  const existingUsers = await userOrm.getUserByEmail(email);
  if (existingUsers.length > 0) {
    throw new Error('Email already registered');
  }

  // Hash password
  const passwordHash = await hashPassword(password);

  // Create user
  const [user] = await userOrm.insertUser([{
    email,
    password_hash: passwordHash,
    name: displayName,
    role: UserRole.USER,
  } as UserModel]);

  // Create session
  const session = await createSession(user.id);

  return { user, session };
}

/**
 * Sign in with email and password
 */
export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ user: UserModel; session: SessionModel }> {
  // Find user by email
  const users = await userOrm.getUserByEmail(email);
  if (users.length === 0) {
    throw new Error('Invalid email or password');
  }

  const user = users[0];

  // Verify password
  const passwordHash = await hashPassword(password);
  if (user.password_hash !== passwordHash) {
    throw new Error('Invalid email or password');
  }

  // Create session (no need to update last_login as it doesn't exist in schema)
  const session = await createSession(user.id);

  return { user, session };
}

/**
 * Sign in or sign up with Google OAuth
 */
export async function signInWithGoogle(
  _googleId: string,
  email: string,
  displayName: string,
  profileImageUrl?: string
): Promise<{ user: UserModel; session: SessionModel; isNewUser: boolean }> {
  // Check if user exists with this email
  let users = await userOrm.getUserByEmail(email);
  let isNewUser = false;

  if (users.length === 0) {
    // Create new user
    isNewUser = true;
    const [newUser] = await userOrm.insertUser([{
      email,
      password_hash: '', // Google auth doesn't use password
      name: displayName,
      avatar_url: profileImageUrl,
      role: UserRole.USER,
    } as UserModel]);

    users = [newUser];
  }

  const user = users[0];

  // Create session
  const session = await createSession(user.id);

  return { user, session, isNewUser };
}

/**
 * Validate session and get user
 */
export async function validateSession(token: string): Promise<UserModel | null> {
  // Find session by token
  const sessions = await sessionOrm.getSessionByToken(token);
  if (sessions.length === 0) {
    return null;
  }

  const session = sessions[0];

  // Check if expired
  const now = Date.now();
  const expiresAt = parseInt(session.expires_at);
  if (now > expiresAt) {
    // Delete expired session
    await sessionOrm.deleteSessionByToken(token);
    return null;
  }

  // Get user
  const users = await userOrm.getUserById(session.user_id);
  if (users.length === 0) {
    return null;
  }

  return users[0];
}

/**
 * Sign out - delete session
 */
export async function signOut(token: string): Promise<void> {
  await sessionOrm.deleteSessionByToken(token);
}

/**
 * Get current user from auth store
 */
export async function getCurrentUser(): Promise<UserModel | null> {
  const token = getAuthToken();
  if (!token) {
    return null;
  }

  return validateSession(token);
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  userId: string,
  updates: Partial<Pick<UserModel, 'name' | 'avatar_url'>>
): Promise<UserModel> {
  const users = await userOrm.getUserById(userId);
  if (users.length === 0) {
    throw new Error('User not found');
  }

  const user = users[0];
  const [updatedUser] = await userOrm.setUserById(userId, {
    ...user,
    ...updates,
  });

  return updatedUser;
}
