"use client";

import { useMemo } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import { planoDoPerfil } from "@/lib/profile";

export function usePlano() {
  const { profile } = useAuth();
  const plano = useMemo(() => planoDoPerfil(profile), [profile]);

  return {
    plano,
  };
}
