import { z } from "zod";
import { PLANO_PADRAO } from "./dashboard-data";
import type { Plano } from "./dashboard-types";

export const CHAVES = {
  PLANO: "horizonte:plano",
  RASCUNHO_ONBOARDING: "horizonte:onboarding:rascunho",
} as const;

export type PassoId = "renda" | "idade" | "patrimonio" | "aporte" | "rendimento";

export type Respostas = Record<PassoId, string>;

export interface Passo {
  id: PassoId;
  rotulo: string;
  titulo: string;
  dica: string;
  prefixo: string;
  placeholder: string;
  sufixo: string;
}

export const PASSOS: readonly Passo[] = [
  {
    id: "renda",
    rotulo: "Objetivo",
    titulo: "Quanto você quer receber por mês quando viver de renda?",
    dica: "Pense no valor necessário para cobrir seus custos e manter seu padrão de vida.",
    prefixo: "R$",
    placeholder: "5000",
    sufixo: "por mês",
  },
  {
    id: "idade",
    rotulo: "Idade",
    titulo: "Quantos anos você tem?",
    dica: "Usamos a idade só para calcular com quantos anos você chega à independência financeira.",
    prefixo: "",
    placeholder: "20",
    sufixo: "anos",
  },
  {
    id: "patrimonio",
    rotulo: "Patrimônio atual",
    titulo: "Quanto você já tem guardado ou investido?",
    dica: "Se ainda não tem nada guardado, pode começar com zero.",
    prefixo: "R$",
    placeholder: "8000",
    sufixo: "",
  },
  {
    id: "aporte",
    rotulo: "Aporte mensal",
    titulo: "Quanto você consegue guardar por mês?",
    dica: "Você pode ajustar esse valor depois, a qualquer momento, no simulador.",
    prefixo: "R$",
    placeholder: "1200",
    sufixo: "por mês",
  },
  {
    id: "rendimento",
    rotulo: "Rendimento",
    titulo: "Quanto o seu dinheiro rende por ano?",
    dica: "Informe a taxa média anual esperada para seus investimentos.",
    prefixo: "",
    placeholder: "10",
    sufixo: "% ao ano",
  },
];

export const INFLACAO_PADRAO = PLANO_PADRAO.inflacao;

export const RESPOSTAS_VAZIAS: Respostas = {
  renda: "",
  idade: "",
  patrimonio: "",
  aporte: "",
  rendimento: "",
};

/* ------------------------------------------------------------------ */
/* Validação                                                           */
/* ------------------------------------------------------------------ */

// Número com sinal opcional e parte decimal opcional, separada por "," ou "." (ex.: 1200, 9,5, -3).
const REGEX_NUMERO = /^-?\d+(?:[.,]\d+)?$/;

/** Converte o texto digitado (aceita vírgula decimal) em número. */
export function paraNumero(valor: string): number {
  return Number(valor.trim().replace(",", "."));
}

/** Campo numérico base: obrigatório, formato válido e não negativo. */
function campoNumerico() {
  return z
    .string()
    .trim()
    .min(1, "Por favor, preencha este campo para continuar.")
    .regex(REGEX_NUMERO, "Informe um número válido.")
    .transform(paraNumero)
    .refine((valor) => Number.isFinite(valor), "Informe um número válido.")
    .refine((valor) => valor >= 0, "O valor não pode ser negativo.");
}

/**
 * Cria o schema do passo atual. Recebe o patrimônio já informado porque a
 * validação do aporte depende dele.
 */
export function criarSchemaPasso(id: PassoId, patrimonio: string) {
  let campo = campoNumerico();

  switch (id) {
    case "renda":
      campo = campo.refine((v) => v > 0, "A renda mensal precisa ser maior que zero.");
      break;

    case "idade":
      campo = campo.refine(
        (v) => Number.isInteger(v) && v >= 16 && v <= 100,
        "Informe uma idade em anos inteiros, entre 16 e 100.",
      );
      break;

    case "aporte":
      // Impede começar sem patrimônio e sem aporte.
      campo = campo.refine(
        (v) => !(v === 0 && paraNumero(patrimonio) === 0),
        "Como você está começando do zero, o aporte precisa ser maior que zero!",
      );
      break;

    case "rendimento":
      campo = campo
        .refine((v) => v > 0, "O rendimento precisa ser maior que zero.")
        .refine((v) => v <= 100, "Informe um rendimento de até 100% ao ano.");
      break;
  }

  return z.object({ valor: campo });
}

export type PassoSchema = ReturnType<typeof criarSchemaPasso>;
export type PassoEntrada = z.input<PassoSchema>;
export type PassoSaida = z.output<PassoSchema>;

/* ------------------------------------------------------------------ */
/* Armazenamento local                                                 */
/* ------------------------------------------------------------------ */

export function carregarRascunho(): Respostas {
  try {
    const bruto = window.localStorage.getItem(CHAVES.RASCUNHO_ONBOARDING);
    const salvo: unknown = bruto ? JSON.parse(bruto) : null;

    if (typeof salvo !== "object" || salvo === null) return RESPOSTAS_VAZIAS;

    const registro = salvo as Record<string, unknown>;

    return PASSOS.reduce<Respostas>((acc, { id }) => {
      const valor = registro[id];
      return { ...acc, [id]: typeof valor === "string" ? valor : "" };
    }, RESPOSTAS_VAZIAS);
  } catch {
    return RESPOSTAS_VAZIAS;
  }
}

export function salvarRascunho(respostas: Respostas): void {
  try {
    window.localStorage.setItem(CHAVES.RASCUNHO_ONBOARDING, JSON.stringify(respostas));
  } catch {
    // Sem armazenamento disponível: o rascunho apenas não é persistido.
  }
}

export function removerRascunho(): void {
  try {
    window.localStorage.removeItem(CHAVES.RASCUNHO_ONBOARDING);
  } catch {
    // Ignorado: não impede a conclusão do onboarding.
  }
}

export function montarPlano(respostas: Respostas): Plano {
  return {
    renda: paraNumero(respostas.renda),
    idade: paraNumero(respostas.idade),
    patrimonio: paraNumero(respostas.patrimonio),
    aporte: paraNumero(respostas.aporte),
    rendimento: paraNumero(respostas.rendimento),
    inflacao: INFLACAO_PADRAO,
  };
}

/** Salva o plano no formato lido pelo dashboard. Retorna `false` se falhar. */
export function salvarPlano(plano: Plano): boolean {
  try {
    window.localStorage.setItem(CHAVES.PLANO, JSON.stringify(plano));
    return true;
  } catch {
    return false;
  }
}
