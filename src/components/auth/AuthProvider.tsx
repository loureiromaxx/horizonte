
"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type AuthMode = "login" | "register" | "recovery" | null;

interface AuthContextType {
  authMode: AuthMode;
  openAuth: (mode: Exclude<AuthMode, null>) => void;
  closeAuth: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authMode, setAuthMode] = useState<AuthMode>(null);

  function openAuth(mode: Exclude<AuthMode, null>) {
    setAuthMode(mode);
  }

  function closeAuth() {
    setAuthMode(null);
  }

  return (
    <AuthContext.Provider
      value={{ authMode, openAuth, closeAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth deve ser utilizado dentro de AuthProvider.");
  }

  return context;
}
