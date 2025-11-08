import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
  resetPassword,
  AuthError,
} from '../services/authService';

interface AuthContextType {
  // User state
  user: User | null;
  loading: boolean;
  error: string | null;
  
  // Authentication methods
  signUp: (email: string, password: string, displayName?: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  
  // Helper methods
  clearError: () => void;
  isAuthenticated: boolean;
  userEmail: string | null;
  userName: string | null;
  userId: string | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Listen to auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
      setError(null); // Clear errors on successful auth state change
    });

    return unsubscribe;
  }, []);

  // Sign up with email and password
  const handleSignUp = useCallback(async (
    email: string,
    password: string,
    displayName?: string
  ) => {
    try {
      setError(null);
      setLoading(true);
      await signUpWithEmail(email, password, displayName);
      // User state will be updated automatically via onAuthStateChanged
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message);
      throw err; // Re-throw so components can handle it
    } finally {
      setLoading(false);
    }
  }, []);

  // Sign in with email and password
  const handleSignIn = useCallback(async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);
      await signInWithEmail(email, password);
      // User state will be updated automatically via onAuthStateChanged
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message);
      throw err; // Re-throw so components can handle it
    } finally {
      setLoading(false);
    }
  }, []);

  // Sign in with Google
  const handleGoogleSignIn = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      await signInWithGoogle();
      // User state will be updated automatically via onAuthStateChanged
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message);
      throw err; // Re-throw so components can handle it
    } finally {
      setLoading(false);
    }
  }, []);

  // Sign out
  const handleSignOut = useCallback(async () => {
    try {
      setError(null);
      await signOutUser();
      setUser(null);
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message);
      throw err;
    }
  }, []);

  // Reset password
  const handleResetPassword = useCallback(async (email: string) => {
    try {
      setError(null);
      await resetPassword(email);
    } catch (err) {
      const authError = err as AuthError;
      setError(authError.message);
      throw err;
    }
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Computed values
  const isAuthenticated = user !== null;
  const userEmail = user?.email || null;
  const userName = user?.displayName || user?.email?.split('@')[0] || null;
  const userId = user?.uid || null;

  const value: AuthContextType = {
    // State
    user,
    loading,
    error,
    
    // Methods
    signUp: handleSignUp,
    signIn: handleSignIn,
    signInWithGoogle: handleGoogleSignIn,
    signOut: handleSignOut,
    resetPassword: handleResetPassword,
    clearError,
    
    // Helpers
    isAuthenticated,
    userEmail,
    userName,
    userId,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


