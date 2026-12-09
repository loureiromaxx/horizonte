"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Meta } from "@/types/meta";
import {
  EVENTO_METAS,
  atualizarMeta,
  converterMetas,
  criarMeta,
  excluirMeta,
  lerMetasTexto,
} from "@/services/metas-service";

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO_METAS, aoMudar);
  window.addEventListener("storage", aoMudar);
  return () => {
    window.removeEventListener(EVENTO_METAS, aoMudar);
    window.removeEventListener("storage", aoMudar);
  };
}

function textoNoServidor(): string {
  return "[]";
}

export function useMetas() {
  const texto = useSyncExternalStore(assinar, lerMetasTexto, textoNoServidor);
  const metas = useMemo<Meta[]>(() => converterMetas(texto), [texto]);

  return {
    metas,
    criar: criarMeta,
    atualizar: atualizarMeta,
    excluir: excluirMeta,
  };
}