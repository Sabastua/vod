import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  User,
  UserCredential,
} from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

export interface AuthError {
  code: string;
  message: string;
}

/**
 * Sign up with email and password
 */
export const signUpWithEmail = async (
  email: string,
  password: string,
  displayName?: string
): Promise<UserCredential> => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    // Update user profile with display name if provided
    if (displayName && userCredential.user) {
      await updateProfile(userCredential.user, {
        displayName: displayName,
      });
    }
    
    return userCredential;
  } catch (error: any) {
    throw {
      code: error.code,
      message: getErrorMessage(error.code),
    } as AuthError;
  }
};

/**
 * Sign in with email and password
 */
export const signInWithEmail = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    throw {
      code: error.code,
      message: getErrorMessage(error.code),
    } as AuthError;
  }
};

/**
 * Sign in with Google
 * Note: Google Sign-In implementation simplified for compatibility.
 * For production, you may need to use expo-google-sign-in or configure
 * OAuth flow properly with WebBrowser.
 */
export const signInWithGoogle = async (): Promise<UserCredential> => {
  try {
    // TODO: Implement Google Sign-In
    // For now, this is a placeholder that will need proper OAuth implementation
    // Options:
    // 1. Use expo-google-sign-in package (recommended for native)
    // 2. Use WebBrowser.openAuthSessionAsync for OAuth flow
    // 3. Use Firebase's built-in Google Sign-In if available
    
    throw new Error(
      'Google Sign-In is not yet fully implemented. ' +
      'Please use email/password authentication for now, or implement Google OAuth using expo-google-sign-in or WebBrowser.'
    );
  } catch (error: any) {
    throw {
      code: error.code || 'auth/google-sign-in-failed',
      message: error.message || 'Google sign-in is not yet configured. Please use email/password authentication.',
    } as AuthError;
  }
};

/**
 * Sign out current user
 */
export const signOutUser = async (): Promise<void> => {
  try {
    await signOut(auth);
  } catch (error: any) {
    throw {
      code: error.code,
      message: getErrorMessage(error.code),
    } as AuthError;
  }
};

/**
 * Send password reset email
 */
export const resetPassword = async (email: string): Promise<void> => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error: any) {
    throw {
      code: error.code,
      message: getErrorMessage(error.code),
    } as AuthError;
  }
};

/**
 * Get current user
 */
export const getCurrentUser = (): User | null => {
  return auth.currentUser;
};

/**
 * Convert Firebase error codes to user-friendly messages
 */
const getErrorMessage = (errorCode: string): string => {
  switch (errorCode) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Please sign in instead.';
    case 'auth/invalid-email':
      return 'Invalid email address. Please check and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled. Please contact support.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use at least 6 characters.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Please contact support.';
    case 'auth/user-not-found':
      return 'No account found with this email. Please sign up first.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.';
    case 'auth/too-many-requests':
      return 'Too many failed attempts. Please try again later.';
    case 'auth/invalid-credential':
      return 'Invalid credentials. Please check your email and password.';
    default:
      return 'An error occurred. Please try again.';
  }
};


