export function formatarMoeda(valor: number | string | null | undefined): string {
  const numero = Number(valor);

  if (valor === null || valor === undefined || !Number.isFinite(numero)) {
    return "—";
  }

  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });
}

export function formatarPrevisao(dataStr: unknown): string {
  if (typeof dataStr !== "string") return "";

  const correspondencia = dataStr.match(/^(\d{4})-(\d{2})$/);

  if (!correspondencia) return "";

  const [, ano, mes] = correspondencia;
  const numeroMes = Number(mes);

  const meses = [
    "jan", "fev", "mar", "abr", "mai", "jun",
    "jul", "ago", "set", "out", "nov", "dez",
  ];

  if (numeroMes < 1 || numeroMes > 12) return "";

  return `Previsão: ${meses[numeroMes - 1]}/${ano}`;
}

export function formatarMesAno(dataStr: unknown): string {
  const previsao = formatarPrevisao(dataStr);
  return previsao.replace("Previsão: ", "");
}