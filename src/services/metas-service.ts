import type { IMeta, INovaMeta } from "@/types";
import type { Meta, MetaInput } from "@/types/meta";
import {
  addMeta as inserirMeta,
  deleteMeta as removerMeta,
  getMetas,
  updateMeta as salvarMeta,
} from "./storage";

function converterMeta(meta: IMeta): Meta {
  return {
    id: meta.id,
    nome: meta.nome,
    valorMeta: meta.valor_objetivo,
    valorAtual: meta.valor_atual,
    dataDesejada: meta.data_limite.slice(0, 7),
  };
}

function converterMetaInput(meta: MetaInput): INovaMeta {
  return {
    nome: meta.nome,
    valor_objetivo: meta.valorMeta,
    valor_atual: meta.valorAtual,
    data_limite: `${meta.dataDesejada}-01`,
  };
}

export async function listarMetas(userId: string): Promise<Meta[]> {
  const metas = await getMetas(userId);
  return metas.map(converterMeta);
}

export async function criarMeta(userId: string, meta: MetaInput): Promise<Meta> {
  const criada = await inserirMeta(userId, converterMetaInput(meta));
  return converterMeta(criada);
}

export async function atualizarMeta(
  userId: string,
  id: string,
  meta: MetaInput
): Promise<Meta> {
  const atualizada = await salvarMeta(userId, id, converterMetaInput(meta));
  return converterMeta(atualizada);
}

export async function excluirMeta(userId: string, id: string): Promise<void> {
  await removerMeta(userId, id);
}
