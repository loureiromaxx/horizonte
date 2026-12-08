"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Plano } from "@/types/plano";
import {
  EVENTO_PLANO,
  converterPlano,
  lerPlanoTexto,
  salvarPlano,
} from "@/services/plano-service";

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO_PLANO, aoMudar);
  window.addEventListener("storage", aoMudar);
  return () => {
    window.removeEventListener(EVENTO_PLANO, aoMudar);
    window.removeEventListener("storage", aoMudar);
  };
}

function textoNoServidor(): string {
  return "";
}

export function usePlano() {
  const texto = useSyncExternalStore(assinar, lerPlanoTexto, textoNoServidor);
  const plano = useMemo<Plano>(() => converterPlano(texto), [texto]);

  return {
    plano,
    temPlanoSalvo: texto !== "",
    salvar: salvarPlano,
  };
}
