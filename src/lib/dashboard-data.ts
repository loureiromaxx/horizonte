import type { Meta, Plano } from "./dashboard-types";

export const PLANO_PADRAO: Plano = {
  renda: 5000,
  idade: 22,
  patrimonio: 8000,
  aporte: 1200,
  rendimento: 10,
  inflacao: 4.5,
};

function lerLocalStorage<T>(chave: string, validar: (valor: unknown) => valor is T): T | null {
  try {
    const texto = window.localStorage.getItem(chave);
    if (!texto) return null;

    const valor: unknown = JSON.parse(texto);
    return validar(valor) ? valor : null;
  } catch (erro) {
    console.error(`Não foi possível carregar "${chave}" do armazenamento local.`, erro);
    return null;
  }
}

function ehObjeto(valor: unknown): valor is Record<string, unknown> {
  return typeof valor === "object" && valor !== null && !Array.isArray(valor);
}

function numeroOu(valor: unknown, padrao: number): number {
  const numero = Number(valor);
  return Number.isFinite(numero) ? numero : padrao;
}

export function carregarPlano(): Plano {
  const salvo = lerLocalStorage("horizonte:plano", ehObjeto);
  if (!salvo) return PLANO_PADRAO;

  return {
    renda: numeroOu(salvo.renda, PLANO_PADRAO.renda),
    idade: numeroOu(salvo.idade, PLANO_PADRAO.idade),
    patrimonio: numeroOu(salvo.patrimonio, PLANO_PADRAO.patrimonio),
    aporte: numeroOu(salvo.aporte, PLANO_PADRAO.aporte),
    rendimento: numeroOu(salvo.rendimento, PLANO_PADRAO.rendimento),
    inflacao: numeroOu(salvo.inflacao, PLANO_PADRAO.inflacao),
  };
}

export function listarMetas(): Meta[] {
  const salvas = lerLocalStorage("metas", (valor): valor is unknown[] => Array.isArray(valor));
  if (!salvas) return [];

  return salvas.flatMap((valor): Meta[] => {
    if (!ehObjeto(valor) || typeof valor.nome !== "string") return [];
    return [{
      id: typeof valor.id === "string" ? valor.id : undefined,
      nome: valor.nome,
      valorAtual: numeroOu(valor.valorAtual, 0),
      valorMeta: numeroOu(valor.valorMeta, 0),
      dataDesejada: typeof valor.dataDesejada === "string" ? valor.dataDesejada : "",
    }];
  });
}
