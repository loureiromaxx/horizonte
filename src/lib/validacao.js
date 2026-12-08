
export function validarMeta({ nome, valorMeta, valorAtual, dataDesejada }) {
  const erros = {};

  // Nome da meta
  if (typeof nome !== "string" || !nome.trim()) {
    erros.nome = "Informe o nome da meta.";
  }

  // Valor desejado da meta
  const meta = Number(valorMeta);

  if (
    valorMeta === "" ||
    !Number.isFinite(meta) ||
    meta <= 0
  ) {
    erros.valorMeta = "Informe um valor maior que zero.";
  }

  // Valor já guardado
  const atual = Number(valorAtual);

  if (
    valorAtual === "" ||
    !Number.isFinite(atual) ||
    atual < 0
  ) {
    erros.valorAtual = "Informe um valor válido, igual ou maior que zero.";
  } else if (Number.isFinite(meta) && meta > 0 && atual > meta) {
    erros.valorAtual = "Não pode ser maior que o valor da meta.";
  }

  // Data desejada
  if (typeof dataDesejada !== "string" || !dataDesejada) {
    erros.dataDesejada = "Escolha a data desejada.";
  } else {
    const formatoValido = /^\d{4}-(0[1-9]|1[0-2])$/.test(dataDesejada);

    if (!formatoValido) {
      erros.dataDesejada = "Informe uma data válida.";
    } else {
      const hoje = new Date();

      const mesAtual = 
        `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}`;

      if (dataDesejada < mesAtual) {
        erros.dataDesejada = "Escolha o mês atual ou um mês futuro.";
      }
    }
  }

  return erros;
}
