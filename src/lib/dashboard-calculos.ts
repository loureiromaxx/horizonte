import type { Plano, ProjecaoCompleta } from "./dashboard-types";

export const HORIZONTE_PROJECAO_ANOS = 45;

function rentabilidadeRealAnual(rendimento: number, inflacao: number): number | null {
  if (
    !Number.isFinite(rendimento) ||
    !Number.isFinite(inflacao) ||
    rendimento <= -100 ||
    inflacao <= -100
  ) {
    return null;
  }

  return (1 + rendimento / 100) / (1 + inflacao / 100) - 1;
}

function rentabilidadeRealMensal(anual: number | null): number | null {
  if (anual === null || !Number.isFinite(anual) || anual <= -1) return null;
  return Math.pow(1 + anual, 1 / 12) - 1;
}

function patrimonioMeta(renda: number, rentabilidade: number | null): number | null {
  if (
    !Number.isFinite(renda) ||
    renda <= 0 ||
    rentabilidade === null ||
    !Number.isFinite(rentabilidade) ||
    rentabilidade <= 0
  ) {
    return null;
  }
  return (renda * 12) / rentabilidade;
}

function proximoMes(patrimonio: number, aporte: number, rentabilidade: number): number | null {
  if (
    !Number.isFinite(patrimonio) ||
    !Number.isFinite(aporte) ||
    !Number.isFinite(rentabilidade) ||
    patrimonio < 0 ||
    aporte < 0 ||
    rentabilidade <= -1
  ) {
    return null;
  }
  return patrimonio * (1 + rentabilidade) + aporte;
}

interface Simulacao {
  mesesAteMeta: number | null;
  anosAteMeta: number | null;
  mesDoAno: string | null;
  anoChegada: number | null;
  idadeNaMeta: number | null;
  totalAportado: number | null;
}

function simular(
  patrimonioInicial: number,
  aporte: number,
  rentabilidade: number | null,
  meta: number | null,
  idade: number,
): Simulacao {
  const falha: Simulacao = {
    mesesAteMeta: null,
    anosAteMeta: null,
    mesDoAno: null,
    anoChegada: null,
    idadeNaMeta: null,
    totalAportado: null,
  };

  if (
    rentabilidade === null ||
    meta === null ||
    !Number.isFinite(patrimonioInicial) ||
    !Number.isFinite(aporte) ||
    !Number.isFinite(rentabilidade) ||
    !Number.isFinite(meta) ||
    !Number.isFinite(idade) ||
    patrimonioInicial < 0 ||
    aporte < 0 ||
    rentabilidade <= -1 ||
    meta <= 0 ||
    idade < 0
  ) {
    return falha;
  }

  let patrimonio = patrimonioInicial;
  let meses = 0;
  const limiteMeses = HORIZONTE_PROJECAO_ANOS * 12;

  while (patrimonio < meta && meses < limiteMeses) {
    const seguinte = proximoMes(patrimonio, aporte, rentabilidade);
    if (seguinte === null || !Number.isFinite(seguinte)) return falha;
    patrimonio = seguinte;
    meses++;
  }

  if (patrimonio < meta) return falha;

  const dataChegada = new Date();
  dataChegada.setDate(1);
  dataChegada.setMonth(dataChegada.getMonth() + meses);

  return {
    mesesAteMeta: meses,
    anosAteMeta: Math.ceil(meses / 12),
    mesDoAno: dataChegada.toLocaleString("pt-BR", { month: "short" }).replace(".", ""),
    anoChegada: dataChegada.getFullYear(),
    idadeNaMeta: idade + Math.floor(meses / 12),
    totalAportado: aporte * meses,
  };
}

function calcularPatrimonio(
  inicial: number,
  aporte: number,
  rentabilidade: number | null,
  anos: number,
): number[] {
  if (
    rentabilidade === null ||
    !Number.isFinite(inicial) ||
    !Number.isFinite(aporte) ||
    !Number.isFinite(rentabilidade) ||
    !Number.isFinite(anos) ||
    inicial < 0 ||
    aporte < 0 ||
    rentabilidade <= -1 ||
    anos < 0
  ) {
    return [];
  }

  const valores = [inicial];
  let patrimonio = inicial;
  for (let mes = 1; mes <= Math.floor(anos * 12); mes++) {
    const seguinte = proximoMes(patrimonio, aporte, rentabilidade);
    if (seguinte === null || !Number.isFinite(seguinte)) return [];
    patrimonio = seguinte;
    if (mes % 12 === 0) valores.push(patrimonio);
  }
  return valores;
}

const PROJECAO_INVALIDA: ProjecaoCompleta = {
  erro: "Os dados informados são inválidos.",
  rentabilidadeRealAnual: null,
  rentabilidadeRealMensal: null,
  patrimonioMeta: null,
  mesesAteMeta: null,
  mesDoAno: null,
  anosAteMeta: null,
  idadeNaMeta: null,
  anoChegada: null,
  totalAportado: null,
  patrimonio5Anos: [],
};

export function calcularPlanoCompleto(dados: Plano): ProjecaoCompleta {
  const { renda, idade, patrimonio, aporte, rendimento, inflacao } = dados;

  if (
    ![renda, idade, patrimonio, aporte, rendimento, inflacao].every(Number.isFinite) ||
    renda <= 0 ||
    idade < 0 ||
    patrimonio < 0 ||
    aporte < 0 ||
    rendimento <= -100 ||
    inflacao <= -100
  ) {
    return PROJECAO_INVALIDA;
  }

  const anual = rentabilidadeRealAnual(rendimento, inflacao);
  const mensal = rentabilidadeRealMensal(anual);
  const metaCalculada = patrimonioMeta(renda, anual);
  const meta = metaCalculada !== null && Number.isFinite(metaCalculada) ? metaCalculada : null;
  const simulacao = simular(patrimonio, aporte, mensal, meta, idade);
  const anosProjecao = Math.min(HORIZONTE_PROJECAO_ANOS, (simulacao.anosAteMeta ?? 30) + 15);

  return {
    rentabilidadeRealAnual: anual,
    rentabilidadeRealMensal: mensal,
    patrimonioMeta: meta === null ? null : Math.round(meta),
    ...simulacao,
    patrimonio5Anos: calcularPatrimonio(patrimonio, aporte, mensal, anosProjecao),
  };
}
