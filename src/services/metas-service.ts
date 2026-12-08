import type { Meta, MetaInput } from "@/types/meta";

const CHAVE = "metas";
export const EVENTO_METAS = "metas:atualizadas";

export function lerMetasTexto(): string {
  try {
    return localStorage.getItem(CHAVE) ?? "[]";
  } catch {
    return "[]";
  }
}

export function converterMetas(texto: string): Meta[] {
  try {
    const dados: unknown = JSON.parse(texto);
    return Array.isArray(dados) ? (dados as Meta[]) : [];
  } catch {
    return [];
  }
}

export function listarMetas(): Meta[] {
  return converterMetas(lerMetasTexto());
}

function salvarMetas(metas: Meta[]): void {
  localStorage.setItem(CHAVE, JSON.stringify(metas));
  window.dispatchEvent(new CustomEvent(EVENTO_METAS));
}

export function criarMeta(dados: MetaInput): Meta {
  const nova: Meta = { id: crypto.randomUUID(), ...dados };
  salvarMetas([...listarMetas(), nova]);
  return nova;
}

export function buscarMeta(id: string): Meta | undefined {
  return listarMetas().find((meta) => meta.id === id);
}

export function atualizarMeta(id: string, dados: MetaInput): void {
  const metas = listarMetas().map((meta) =>
    meta.id === id ? { ...meta, ...dados } : meta
  );
  salvarMetas(metas);
}

export function excluirMeta(id: string): void {
  const metas = listarMetas().filter((meta) => meta.id !== id);
  salvarMetas(metas);
}