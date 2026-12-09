import type { Plano } from "@/types/plano";
import { calcularPlanoCompleto, simularAteMeta } from "@/lib/calculos";

export type Marco = {
  nome: string;
  valor: number;
  patrimonioAtual: number;
  percentual: number;
  concluido: boolean;
  previsao: string;
};

const MARCOS_FIXOS = [
  { nome: "Reserva de emergência", valor: 15000 },
  { nome: "Primeiros R$ 50 mil", valor: 50000 },
  { nome: "R$ 250 mil", valor: 250000 },
];

export function calcularMarcos(plano: Plano): Marco[] {
  const calculos = calcularPlanoCompleto(plano);

  const marcos = [...MARCOS_FIXOS];

  if (calculos.patrimonioMeta !== null) {
    marcos.push({
      nome: "Independência financeira",
      valor: calculos.patrimonioMeta,
    });
  }

  return marcos.map((marco) => {
    const concluido = plano.patrimonio >= marco.valor;

    const simulacao = simularAteMeta(
      plano.patrimonio,
      plano.aporte,
      calculos.rentabilidadeRealMensal ?? Number.NaN,
      marco.valor,
      plano.idade
    );

    let previsao = "sem previsão";
    if (concluido) {
      previsao = "concluído";
    } else if (simulacao.atingiuMeta) {
      previsao = `${simulacao.mesDoAno}/${simulacao.anoChegada}`;
    }

    return {
      nome: marco.nome,
      valor: marco.valor,
      patrimonioAtual: plano.patrimonio,
      percentual: Math.min(100, Math.round((plano.patrimonio / marco.valor) * 100)),
      concluido,
      previsao,
    };
  });
}