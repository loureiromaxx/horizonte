"use client";

import { getProfile } from "@/services/storage";
import { supabase } from "@/services/supabase";
import type { IProfile } from "@/types";
import type { User } from "@supabase/supabase-js";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type AuthMode = "login" | "register" | "recovery" | null;

interface AuthContextType {
  authMode: AuthMode;
  user: User | null;
  loading: boolean;
  profile: IProfile | null;
  signOut: () => Promise<void>;
  setUser: (user: User | null ) => void;
  openAuth: (mode: Exclude<AuthMode, null>) => void;
  closeAuth: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authMode, setAuthMode] = useState<AuthMode>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [profile, setProfile] = useState<IProfile | null>(null);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    let mounted = true;

    async function loadProfile() {
      if (!user) {
          setProfile(null);
          setLoading(false)
          return;
        }
      
      setLoading(true);

      try {
        const userProfile =  await getProfile(user.id);

        if (mounted) {
          setProfile(userProfile);
        }
      } catch (error) {
        console.error('Erro ao carregar perfil:', error);

        if (mounted) {
          setProfile(null);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadProfile();
    
    return () => {
      mounted = false;
    };
  }, [user]);

  function openAuth(mode: Exclude<AuthMode, null>) {
    setAuthMode(mode);
  }

  function closeAuth() {
    setAuthMode(null);
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  return (
    <AuthContext.Provider
      value={{ authMode, openAuth, closeAuth, user, setUser, loading, profile, signOut }}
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
