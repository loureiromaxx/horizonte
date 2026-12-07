export interface Plano {
  renda: number;
  idade: number;
  patrimonio: number;
  aporte: number;
  rendimento: number;
  inflacao: number;
}

export interface Meta {
  id?: string;
  nome: string;
  valorAtual: number;
  valorMeta: number;
  dataDesejada: string;
}

export interface ProjecaoCompleta {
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
}
