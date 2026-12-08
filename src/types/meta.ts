export type Meta = {
  id: string;
  nome: string;
  valorMeta: number;
  valorAtual: number;
  dataDesejada: string;
};

export type MetaInput = Omit<Meta, "id">;