
export function validarDados({
  idadeInput,
  patrimonioInput,
  rendaInput,
  inflacaoInput,
  rendimentoInput,
  aporteInput,
}) {
  const erros = {};

  const idade = idadeInput.value;
  const patrimonio = patrimonioInput.value;
  const renda = rendaInput.value;
  const inflacao = inflacaoInput.value;
  const rendimento = rendimentoInput.value;
  const aporte = aporteInput.value;

  // Idade
  if (idade === "" || !Number.isFinite(Number(idade))) {
    erros.idade = "Insira sua idade.";
  } else if (!Number.isInteger(Number(idade))) {
    erros.idade = "Insira uma idade inteira.";
  } else if (Number(idade) < 16 || Number(idade) > 100) {
    erros.idade = "Insira uma idade entre 16 e 100 anos.";
  }

  // Patrimônio
  if (patrimonio === "" || !Number.isFinite(Number(patrimonio))) {
    erros.patrimonio = "Insira o seu patrimônio atual.";
  } else if (Number(patrimonio) < 0) {
    erros.patrimonio = "Insira um patrimônio igual ou maior que zero.";
  }

  // Renda mensal
  if (renda === "" || !Number.isFinite(Number(renda))) {
    erros.renda = "Insira a renda mensal desejada.";
  } else if (Number(renda) <= 0) {
    erros.renda = "Insira uma renda mensal positiva.";
  }

  // Inflação anual
  if (inflacao === "" || !Number.isFinite(Number(inflacao))) {
    erros.inflacao = "Insira a inflação anual.";
  } else if (Number(inflacao) < 0) {
    erros.inflacao = "A inflação não pode ser negativa.";
  }

  // Rendimento anual
  if (rendimento === "" || !Number.isFinite(Number(rendimento))) {
    erros.rendimento = "Insira o rendimento anual.";
  } else if (Number(rendimento) <= 0) {
    erros.rendimento = "O rendimento anual deve ser maior que zero.";
  }

  // Aporte mensal
  if (aporte === "" || !Number.isFinite(Number(aporte))) {
    erros.aporte = "Insira o aporte mensal.";
  } else if (Number(aporte) < 0) {
    erros.aporte = "O aporte não pode ser negativo.";
  }

  return erros;
}

function exibirErro(input, mensagem, posicao = "append") {
  if (!input) return;

  const label = document.querySelector(`label[for="${input.id}"]`);

  if (!label) return;

  let erro = label.querySelector(".mensagem-erro");

  if (!erro) {
    erro = document.createElement("small");

    erro.setAttribute(
      "class",
      "mensagem-erro block mt-1 text-xs font-medium text-red-600"
    );

    if (posicao === "before") {
      const detalhe = label.querySelector("small");
      label.insertBefore(erro, detalhe);
    } else {
      label.appendChild(erro);
    }
  }

  erro.textContent = mensagem;
}

function limparErro(input) {
  if (!input) return;

  const label = document.querySelector(`label[for="${input.id}"]`);

  if (!label) return;

  const erro = label.querySelector(".mensagem-erro");

  if (erro) {
    erro.remove();
  }
}

export function exibirMsgErro(erros, dados) {
  const campos = [
    ["idade", dados.idadeInput],
    ["patrimonio", dados.patrimonioInput],
    ["renda", dados.rendaInput],
    ["inflacao", dados.inflacaoInput],
    ["rendimento", dados.rendimentoInput],
    ["aporte", dados.aporteInput],
  ];

  campos.forEach(([campo, input]) => {
    if (campo in erros) {
      exibirErro(input, erros[campo], campo === "inflacao" ? "before" : "append");
    } else {
      limparErro(input);
    }
  });
}