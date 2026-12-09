"use client";

import { useCallback, useState } from "react";
import type { Meta, MetaInput } from "@/types/meta";
import {
  atualizarMeta,
  criarMeta,
  excluirMeta,
  listarMetas,
} from "@/services/metas-service";

export function useMetas() {
  const [metas, setMetas] = useState<Meta[]>([]);

  const carregar = useCallback(async () => {
    const metasCarregadas = await listarMetas();
    setMetas(metasCarregadas);
  }, []);

  const criar = useCallback(async (dados: MetaInput) => {
    const metaCriada = await criarMeta(dados);
    setMetas((atuais) => [metaCriada, ...atuais]);
  }, []);

  const atualizar = useCallback(async (id: string, dados: MetaInput) => {
    const metaAtualizada = await atualizarMeta(id, dados);
    setMetas((atuais) =>
      atuais.map((meta) => (meta.id === id ? metaAtualizada : meta))
    );
  }, []);

  const excluir = useCallback(async (id: string) => {
    await excluirMeta(id);
    setMetas((atuais) => atuais.filter((meta) => meta.id !== id));
  }, []);

  return {
    metas,
    carregar,
    criar,
    atualizar,
    excluir,
  };
}