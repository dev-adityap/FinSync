import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  type User,
} from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "../lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isGuest: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  continueAsGuest: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [isGuest, setIsGuest] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const friendlyError = (code: string) => {
    switch (code) {
      case "auth/popup-closed-by-user":
        return "Sign-in popup was closed before completing.";
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/user-not-found":
        return "No account found for that email.";
      case "auth/wrong-password":
        return "Incorrect password.";
      case "auth/email-already-in-use":
        return "An account already exists with that email.";
      case "auth/weak-password":
        return "Password should be at least 6 characters.";
      default:
        return "Authentication failed. Please try again.";
    }
  };

  const signInWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      setAuthError("Firebase keys not configured yet.");
      return;
    }
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate("/app");
    } catch (err: any) {
      if (err?.code !== "auth/popup-closed-by-user") {
        setAuthError(friendlyError(err?.code || ""));
      }
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    if (!isFirebaseConfigured || !auth) {
      setAuthError("Firebase keys not configured yet.");
      return;
    }
    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/app");
    } catch (err: any) {
      setAuthError(friendlyError(err?.code || ""));
    }
  };

  const signUpWithEmail = async (email: string, password: string) => {
    if (!isFirebaseConfigured || !auth) {
      setAuthError("Firebase keys not configured yet.");
      return;
    }
    setAuthError(null);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/app");
    } catch (err: any) {
      setAuthError(friendlyError(err?.code || ""));
    }
  };

  const sendPasswordReset = async (email: string) => {
    if (!isFirebaseConfigured || !auth) {
      setAuthError("Firebase keys not configured yet.");
      return;
    }
    setAuthError(null);
    try {
      await sendPasswordResetEmail(auth, email);
    } catch (err: any) {
      setAuthError(friendlyError(err?.code || ""));
    }
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    navigate("/app");
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    setIsGuest(false);
    navigate("/");
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, isGuest, authError, signInWithGoogle, signInWithEmail, signUpWithEmail, sendPasswordReset, continueAsGuest, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
