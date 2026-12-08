import type { Plano } from "@/types/plano";

const CHAVE = "horizonte:plano";
export const EVENTO_PLANO = "plano:atualizado";

export const PLANO_PADRAO: Plano = {
  renda: 5000,
  idade: 22,
  patrimonio: 8000,
  aporte: 1200,
  rendimento: 10,
  inflacao: 4.5,
};

export function lerPlanoTexto(): string {
  try {
    return localStorage.getItem(CHAVE) ?? "";
  } catch {
    return "";
  }
}

export function converterPlano(texto: string): Plano {
  if (!texto) return PLANO_PADRAO;

  try {
    const dados: unknown = JSON.parse(texto);
    if (typeof dados !== "object" || dados === null) return PLANO_PADRAO;
    return { ...PLANO_PADRAO, ...(dados as Partial<Plano>) };
  } catch {
    return PLANO_PADRAO;
  }
}

export function carregarPlano(): Plano {
  return converterPlano(lerPlanoTexto());
}

export function salvarPlano(plano: Plano): boolean {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(plano));
    window.dispatchEvent(new CustomEvent(EVENTO_PLANO));
    return true;
  } catch {
    return false;
  }
}