
export function calcularRentabilidadeRealAnual(rendimentoAnual, inflacaoAnual) {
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

  return ((1 + rendimento) / (1 + inflacao)) - 1;
}

export function calcularRentabilidadeRealMensal(rentabilidadeRealAnual) {
  if (
    !Number.isFinite(rentabilidadeRealAnual) ||
    rentabilidadeRealAnual <= -1
  ) {
    return null;
  }

  return Math.pow(1 + rentabilidadeRealAnual, 1 / 12) - 1;
}

export function calcularPatrimonioMeta(rendaMensal, rentabilidadeRealAnual) {
  if (
    !Number.isFinite(rendaMensal) ||
    rendaMensal <= 0 ||
    !Number.isFinite(rentabilidadeRealAnual) ||
    rentabilidadeRealAnual <= 0
  ) {
    return null;
  }

  return (rendaMensal * 12) / rentabilidadeRealAnual;
}

export function calcularProximoMes(
  patrimonioAtual,
  aporteMensal,
  rentabilidadeMensal
) {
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

  // Mantém a precisão durante a simulação.
  // O arredondamento será feito somente na apresentação.
  return patrimonioAtual * (1 + rentabilidadeMensal) + aporteMensal;
}

export function simularAteMeta(
  patrimonioInicial,
  aporteMensal,
  rentabilidadeMensal,
  patrimonioMeta,
  idadeAtual
) {
  const resultadoFalha = {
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

  // Limite de 45 anos.
  const LIMITE_MAXIMO_MESES = 45 * 12;

  while (patrimonio < patrimonioMeta && meses < LIMITE_MAXIMO_MESES) {
    patrimonio = calcularProximoMes(
      patrimonio,
      aporteMensal,
      rentabilidadeMensal
    );

    if (!Number.isFinite(patrimonio)) {
      return resultadoFalha;
    }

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
    .toLocaleString('pt-BR', { month: 'short' })
    .replace('.', '');

  // Considera apenas os anos completos transcorridos.
  const idadeNaMeta = idadeAtual + Math.floor(meses / 12);

  const totalAportado = aporteMensal * meses;

  return {
    atingiuMeta: true,
    mesesAteMeta: meses,
    anosAteMeta,
    mesDoAno,
    anoChegada: dataChegada.getFullYear(),
    idadeNaMeta,
    totalAportado,
  };
}

export function calcularPatrimonio(
  patrimonioInicial,
  aporteMensal,
  rentabilidadeMensal,
  anos
) {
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
  const patrimonioAnual = [patrimonioAtual];

  const meses = Math.floor(anos * 12);

  for (let mes = 1; mes <= meses; mes++) {
    patrimonioAtual = calcularProximoMes(
      patrimonioAtual,
      aporteMensal,
      rentabilidadeMensal
    );

    if (!Number.isFinite(patrimonioAtual)) {
      return [];
    }

    if (mes % 12 === 0) {
      patrimonioAnual.push(patrimonioAtual);
    }
  }

  return patrimonioAnual;
}

export function calcularAporteNecessario(
  patrimonioMeta,
  patrimonioAtual,
  rentabilidadeMensal,
  meses
) {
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

  // O patrimônio atual já é suficiente para alcançar a meta.
  if (patrimonioAtual * fator >= patrimonioMeta) {
    return 0;
  }

  // Caso não exista rentabilidade.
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

  // Arredonda para cima para evitar ficar abaixo do necessário.
  return Math.ceil(aporte * 100) / 100;
}

// Mantida para compatibilidade com os arquivos antigos.
export function calcularAporte25Anos(
  patrimonioMeta,
  patrimonioAtual,
  rentabilidadeMensal
) {
  return calcularAporteNecessario(
    patrimonioMeta,
    patrimonioAtual,
    rentabilidadeMensal,
    300
  );
}

export function calcularPlanoCompleto(dados = {}) {
  // O operador ?? preserva valores iguais a zero.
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
      erro: 'Os dados informados são inválidos.',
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

  const patrimonioMeta = Number.isFinite(patrimonioMetaCalculado)
    ? patrimonioMetaCalculado
    : null;

  const simulacao = simularAteMeta(
    patrimonio,
    aporte,
    rentabilidadeRealMensal,
    patrimonioMeta,
    idade
  );

  const anosAteMeta = simulacao.anosAteMeta;
  const anoChegada = simulacao.anoChegada ?? null;

  // Projeta até 15 anos depois da meta, respeitando o limite de 45 anos.
  const anosProjecao = Math.min(
    45,
    (anosAteMeta ?? 30) + 15
  );

  const patrimonio5Anos = calcularPatrimonio(
    patrimonio,
    aporte,
    rentabilidadeRealMensal,
    anosProjecao
  );

  return {
    rentabilidadeRealAnual,
    rentabilidadeRealMensal,
    patrimonioMeta:
      patrimonioMeta === null ? null : Math.round(patrimonioMeta),
    mesesAteMeta: simulacao.mesesAteMeta,
    mesDoAno: simulacao.mesDoAno,
    anosAteMeta,
    idadeNaMeta: simulacao.idadeNaMeta,
    anoChegada,
    totalAportado: simulacao.totalAportado,
    patrimonio5Anos,
  };
}