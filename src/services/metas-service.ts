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

export async function listarMetas(): Promise<Meta[]> {
  const metas = await getMetas();
  return metas.map(converterMeta);
}

export async function criarMeta(meta: MetaInput): Promise<Meta> {
  const criada = await inserirMeta(converterMetaInput(meta));
  return converterMeta(criada);
}

export async function atualizarMeta(
  id: string,
  meta: MetaInput
): Promise<Meta> {
  const atualizada = await salvarMeta(id, converterMetaInput(meta));
  return converterMeta(atualizada);
}

export async function excluirMeta(id: string): Promise<void> {
  await removerMeta(id);
}
