import type { Plano } from "@/types/plano";

export const HORIZONTE_PROJECAO_ANOS = 45;

export type ResultadoSimulacao = {
  atingiuMeta: boolean;
  mesesAteMeta: number | null;
  anosAteMeta: number | null;
  idadeNaMeta: number | null;
  totalAportado: number | null;
  mesDoAno: string | null;
  anoChegada: number | null;
};

export type PlanoCalculado = {
  erro?: string;
  rentabilidadeRealAnual: number | null;
  rentabilidadeRealMensal: number | null;
  patrimonioMeta: number | null;
  mesesAteMeta: number | null;
  mesDoAno: string | null;
  anosAteMeta: number | null;
  idadeNaMeta: number | null;
  anoChegada: number | null;
  totalAportado: number | null;
  patrimonio5Anos: number[];
};

export function calcularRentabilidadeRealAnual(
  rendimentoAnual: number,
  inflacaoAnual: number
): number | null {
  if (
    !Number.isFinite(rendimentoAnual) ||
    !Number.isFinite(inflacaoAnual) ||
    rendimentoAnual <= -100 ||
    inflacaoAnual <= -100
  ) {
    return null;
  }

  const rendimento = rendimentoAnual / 100;
  const inflacao = inflacaoAnual / 100;

  return (1 + rendimento) / (1 + inflacao) - 1;
}

export function calcularRentabilidadeRealMensal(
  rentabilidadeRealAnual: number | null
): number | null {
  if (
    rentabilidadeRealAnual === null ||
    !Number.isFinite(rentabilidadeRealAnual) ||
    rentabilidadeRealAnual <= -1
  ) {
    return null;
  }

  return Math.pow(1 + rentabilidadeRealAnual, 1 / 12) - 1;
}

export function calcularPatrimonioMeta(
  rendaMensal: number,
  rentabilidadeRealAnual: number | null
): number | null {
  if (
    !Number.isFinite(rendaMensal) ||
    rendaMensal <= 0 ||
    rentabilidadeRealAnual === null ||
    !Number.isFinite(rentabilidadeRealAnual) ||
    rentabilidadeRealAnual <= 0
  ) {
    return null;
  }

  return (rendaMensal * 12) / rentabilidadeRealAnual;
}

export function calcularProximoMes(
  patrimonioAtual: number,
  aporteMensal: number,
  rentabilidadeMensal: number
): number | null {
  if (
    !Number.isFinite(patrimonioAtual) ||
    !Number.isFinite(aporteMensal) ||
    !Number.isFinite(rentabilidadeMensal) ||
    patrimonioAtual < 0 ||
    aporteMensal < 0 ||
    rentabilidadeMensal <= -1
  ) {
    return null;
  }

  return patrimonioAtual * (1 + rentabilidadeMensal) + aporteMensal;
}

export function simularAteMeta(
  patrimonioInicial: number,
  aporteMensal: number,
  rentabilidadeMensal: number,
  patrimonioMeta: number,
  idadeAtual: number
): ResultadoSimulacao {
  const resultadoFalha: ResultadoSimulacao = {
    atingiuMeta: false,
    mesesAteMeta: null,
    anosAteMeta: null,
    idadeNaMeta: null,
    totalAportado: null,
    mesDoAno: null,
    anoChegada: null,
  };

  if (
    !Number.isFinite(patrimonioInicial) ||
    !Number.isFinite(aporteMensal) ||
    !Number.isFinite(rentabilidadeMensal) ||
    !Number.isFinite(patrimonioMeta) ||
    !Number.isFinite(idadeAtual) ||
    patrimonioInicial < 0 ||
    aporteMensal < 0 ||
    rentabilidadeMensal <= -1 ||
    patrimonioMeta <= 0 ||
    idadeAtual < 0
  ) {
    return resultadoFalha;
  }

  let patrimonio = patrimonioInicial;
  let meses = 0;
  const LIMITE_MAXIMO_MESES = HORIZONTE_PROJECAO_ANOS * 12;

  while (patrimonio < patrimonioMeta && meses < LIMITE_MAXIMO_MESES) {
    const proximo = calcularProximoMes(
      patrimonio,
      aporteMensal,
      rentabilidadeMensal
    );

    if (proximo === null || !Number.isFinite(proximo)) {
      return resultadoFalha;
    }

    patrimonio = proximo;
    meses++;
  }

  if (patrimonio < patrimonioMeta) {
    return resultadoFalha;
  }

  const anosAteMeta = Math.ceil(meses / 12);

  const dataChegada = new Date();
  dataChegada.setDate(1);
  dataChegada.setMonth(dataChegada.getMonth() + meses);

  const mesDoAno = dataChegada
    .toLocaleString("pt-BR", { month: "short" })
    .replace(".", "");

  const idadeNaMeta = idadeAtual + Math.floor(meses / 12);

  return {
    atingiuMeta: true,
    mesesAteMeta: meses,
    anosAteMeta,
    mesDoAno,
    anoChegada: dataChegada.getFullYear(),
    idadeNaMeta,
    totalAportado: aporteMensal * meses,
  };
}

export function calcularPatrimonio(
  patrimonioInicial: number,
  aporteMensal: number,
  rentabilidadeMensal: number,
  anos: number
): number[] {
  if (
    !Number.isFinite(patrimonioInicial) ||
    !Number.isFinite(aporteMensal) ||
    !Number.isFinite(rentabilidadeMensal) ||
    !Number.isFinite(anos) ||
    patrimonioInicial < 0 ||
    aporteMensal < 0 ||
    rentabilidadeMensal <= -1 ||
    anos < 0
  ) {
    return [];
  }

  let patrimonioAtual = patrimonioInicial;
  const patrimonioAnual: number[] = [patrimonioAtual];
  const meses = Math.floor(anos * 12);

  for (let mes = 1; mes <= meses; mes++) {
    const proximo = calcularProximoMes(
      patrimonioAtual,
      aporteMensal,
      rentabilidadeMensal
    );

    if (proximo === null || !Number.isFinite(proximo)) {
      return [];
    }

    patrimonioAtual = proximo;

    if (mes % 12 === 0) {
      patrimonioAnual.push(patrimonioAtual);
    }
  }

  return patrimonioAnual;
}

export function calcularAporteNecessario(
  patrimonioMeta: number,
  patrimonioAtual: number,
  rentabilidadeMensal: number,
  meses: number
): number | null {
  if (
    !Number.isFinite(patrimonioMeta) ||
    !Number.isFinite(patrimonioAtual) ||
    !Number.isFinite(rentabilidadeMensal) ||
    !Number.isInteger(meses) ||
    patrimonioMeta <= 0 ||
    patrimonioAtual < 0 ||
    rentabilidadeMensal <= -1 ||
    meses <= 0
  ) {
    return null;
  }

  const fator = Math.pow(1 + rentabilidadeMensal, meses);

  if (patrimonioAtual * fator >= patrimonioMeta) {
    return 0;
  }

  if (rentabilidadeMensal === 0) {
    return (patrimonioMeta - patrimonioAtual) / meses;
  }

  const numerador =
    (patrimonioMeta - patrimonioAtual * fator) * rentabilidadeMensal;
  const denominador = fator - 1;

  if (denominador === 0) {
    return null;
  }

  const aporte = numerador / denominador;

  if (!Number.isFinite(aporte) || aporte < 0) {
    return null;
  }

  return Math.ceil(aporte * 100) / 100;
}

export function calcularAporte25Anos(
  patrimonioMeta: number,
  patrimonioAtual: number,
  rentabilidadeMensal: number
): number | null {
  return calcularAporteNecessario(
    patrimonioMeta,
    patrimonioAtual,
    rentabilidadeMensal,
    300
  );
}

export function calcularPlanoCompleto(
  dados: Partial<Plano> = {}
): PlanoCalculado {
  const renda = Number(dados.renda ?? 5000);
  const idade = Number(dados.idade ?? 22);
  const patrimonio = Number(dados.patrimonio ?? 8000);
  const aporte = Number(dados.aporte ?? 1200);
  const rendimento = Number(dados.rendimento ?? 10);
  const inflacao = Number(dados.inflacao ?? 4.5);

  const dadosValidos =
    Number.isFinite(renda) &&
    Number.isFinite(idade) &&
    Number.isFinite(patrimonio) &&
    Number.isFinite(aporte) &&
    Number.isFinite(rendimento) &&
    Number.isFinite(inflacao) &&
    renda > 0 &&
    idade >= 0 &&
    patrimonio >= 0 &&
    aporte >= 0 &&
    rendimento > -100 &&
    inflacao > -100;

  if (!dadosValidos) {
    return {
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
  }

  const rentabilidadeRealAnual = calcularRentabilidadeRealAnual(
    rendimento,
    inflacao
  );
  const rentabilidadeRealMensal = calcularRentabilidadeRealMensal(
    rentabilidadeRealAnual
  );
  const patrimonioMetaCalculado = calcularPatrimonioMeta(
    renda,
    rentabilidadeRealAnual
  );
  const patrimonioMeta =
    patrimonioMetaCalculado !== null && Number.isFinite(patrimonioMetaCalculado)
      ? patrimonioMetaCalculado
      : null;

  const simulacao = simularAteMeta(
    patrimonio,
    aporte,
    rentabilidadeRealMensal ?? Number.NaN,
    patrimonioMeta ?? Number.NaN,
    idade
  );

  const anosAteMeta = simulacao.anosAteMeta;
  const anosProjecao = Math.min(
    HORIZONTE_PROJECAO_ANOS,
    (anosAteMeta ?? 30) + 15
  );

  const patrimonio5Anos = calcularPatrimonio(
    patrimonio,
    aporte,
    rentabilidadeRealMensal ?? Number.NaN,
    anosProjecao
  );

  return {
    rentabilidadeRealAnual,
    rentabilidadeRealMensal,
    patrimonioMeta: patrimonioMeta === null ? null : Math.round(patrimonioMeta),
    mesesAteMeta: simulacao.mesesAteMeta,
    mesDoAno: simulacao.mesDoAno,
    anosAteMeta,
    idadeNaMeta: simulacao.idadeNaMeta,
    anoChegada: simulacao.anoChegada,
    totalAportado: simulacao.totalAportado,
    patrimonio5Anos,
  };
}