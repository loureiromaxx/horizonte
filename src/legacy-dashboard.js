
import { carregarPlano } from "../lib/plano-storage.js";
import { listarMetas } from "../lib/metas-storage.js";
import { formatarMoeda, formatarPrevisao } from "../lib/formatadores.js";
import { calcularPlanoCompleto } from "../lib/calculos.js";

function renderizarIndicadores(dados) {
  const calculos = calcularPlanoCompleto(dados);

  const dataChegada = calculos.anoChegada === null
    ? "—"
    : `${calculos.mesDoAno}/${calculos.anoChegada}`;

  const idadeChegada = calculos.idadeNaMeta === null
    ? "—"
    : `aos ${calculos.idadeNaMeta} anos`;

  const anosRestantes = calculos.anosAteMeta ?? "—";

  document.getElementById("indicador-patrimonio").textContent = formatarMoeda(dados.patrimonio);
  document.getElementById("indicador-aporte").textContent = formatarMoeda(dados.aporte);
  document.getElementById("indicador-meta").textContent = `${formatarMoeda(dados.renda)}/mês`;
  document.getElementById("indicador-chegada").textContent = dataChegada;
  document.getElementById("indicador-idade").textContent = idadeChegada;

  const Anos = document.getElementById("anos-restantes");

  if (Anos) {
    Anos.textContent = anosRestantes;
  }
}

function renderizarProximasMetas(listaMetas) {
  const container = document.getElementById("container-proximas-metas");

  if (!container) {
    return;
  }

  const metasParaExibir = listaMetas.slice(0, 3);

  if (metasParaExibir.length === 0) {
    container.textContent = "Você ainda não possui metas cadastradas.";
    return;
  }

  container.innerHTML = metasParaExibir
    .map((meta) => {
      let progresso = 0;

      if (meta.valorMeta > 0) {
        progresso = Math.min(100, Math.round((meta.valorAtual / meta.valorMeta) * 100));
      } else {
        progresso = 0;
      }

      return `
            <div>
                <div class="flex flex-wrap justify-between gap-2 text-[15px]">
                    <b class="wrap-break-word">${meta.nome}</b>
                    <span class="wrap-break-word text-sm text-mut">${formatarMoeda(meta.valorAtual)} de ${formatarMoeda(meta.valorMeta)}</span>
                </div>
                <div class="h-2 bg-seas rounded-full my-2">
                    <div class="h-full bg-sea rounded-full" style="width: ${progresso}%"></div>
                </div>
                <small class="text-mut">${formatarPrevisao(meta.dataDesejada)}</small>
            </div>
        `;
    }).join("");
}

function atualizarDashboard() {
  renderizarIndicadores(carregarPlano());
  renderizarProximasMetas(listarMetas());
}

atualizarDashboard();

window.addEventListener("pageshow", (evento) => {
  if (evento.persisted) atualizarDashboard();
});

window.addEventListener("storage", (evento) => {
  if (evento.key === null || evento.key === "horizonte:plano" || evento.key === "metas") {
    atualizarDashboard();
  }
});
