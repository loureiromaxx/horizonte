"use client";

import { useCallback, useState } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import type { Meta, MetaInput } from "@/types/meta";
import {
  atualizarMeta,
  criarMeta,
  excluirMeta,
  listarMetas,
} from "@/services/metas-service";

export function useMetas() {
  const { user } = useAuth();
  const userId = user?.id;
  const [metas, setMetas] = useState<Meta[]>([]);
  const [carregando, setCarregando] = useState(true);

  const carregar = useCallback(async () => {
    setCarregando(true);
    try {
      if (!userId) throw new Error("É necessário estar autenticado para carregar metas.");
      const metasCarregadas = await listarMetas(userId);
      setMetas(metasCarregadas);
    } finally {
      setCarregando(false);
    }
  }, [userId]);

  const criar = useCallback(async (dados: MetaInput) => {
    if (!userId) throw new Error("É necessário estar autenticado para criar metas.");
    const metaCriada = await criarMeta(userId, dados);
    setMetas((atuais) => [metaCriada, ...atuais]);
  }, [userId]);

  const atualizar = useCallback(async (id: string, dados: MetaInput) => {
    if (!userId) throw new Error("É necessário estar autenticado para atualizar metas.");
    const metaAtualizada = await atualizarMeta(userId, id, dados);
    setMetas((atuais) =>
      atuais.map((meta) => (meta.id === id ? metaAtualizada : meta))
    );
  }, [userId]);

  const excluir = useCallback(async (id: string) => {
    if (!userId) throw new Error("É necessário estar autenticado para excluir metas.");
    await excluirMeta(userId, id);
    setMetas((atuais) => atuais.filter((meta) => meta.id !== id));
  }, [userId]);

  return {
    metas,
    carregando,
    carregar,
    criar,
    atualizar,
    excluir,
  };
}