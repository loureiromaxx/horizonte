"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardChart } from "@/components/DashboardChart";
import { calcularPlanoCompleto, HORIZONTE_PROJECAO_ANOS } from "@/lib/dashboard-calculos";
import { carregarPlano, PLANO_PADRAO } from "@/lib/dashboard-data";
import type { Meta, Plano } from "@/lib/dashboard-types";
import Link from "next/link";
import { useMetaContext } from "@/app/_context/MetaContext";

const METAS_PADRAO: Meta[] = [
  { nome: "Reserva de emergência", valorAtual: 8000, valorMeta: 15000, dataDesejada: "2027-04" },
  { nome: "Primeiros R$ 50 mil", valorAtual: 8000, valorMeta: 50000, dataDesejada: "2029-06" },
  { nome: "R$ 250 mil", valorAtual: 8000, valorMeta: 250000, dataDesejada: "2038-09" },
];

const moeda = (valor: number) => Number(valor).toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export default function DashboardPage() {
  const [plano, definirPlano] = useState<Plano>(PLANO_PADRAO);
  const [carregado, definirCarregado] = useState(false);
  const { metas: metasSupabase } = useMetaContext();

  useEffect(() => {
    function atualizarDashboard() {
      definirPlano(carregarPlano());
      definirCarregado(true);
    }

    function atualizarQuandoMudarArmazenamento(evento: StorageEvent) {
      if (evento.key === null || evento.key === "horizonte:plano") {
        atualizarDashboard();
      }
    }

    atualizarDashboard();
    window.addEventListener("pageshow", atualizarDashboard);
    window.addEventListener("storage", atualizarQuandoMudarArmazenamento);

    return () => {
      window.removeEventListener("pageshow", atualizarDashboard);
      window.removeEventListener("storage", atualizarQuandoMudarArmazenamento);
    };
  }, []);

  const projecao = useMemo(() => calcularPlanoCompleto(plano), [plano]);
  const metas: Meta[] = metasSupabase.map((meta) => ({
    id: meta.id,
    nome: meta.nome,
    valorAtual: meta.valor_atual,
    valorMeta: meta.valor_objetivo,
    dataDesejada: meta.data_limite.slice(0, 7),
  }));
  const metasParaExibir = metas.length ? metas.slice(0, 3) : METAS_PADRAO;
  const tituloMeta = projecao.patrimonioMeta === null
    ? "—"
    : projecao.patrimonioMeta >= 1_000_000
      ? `R$ ${(projecao.patrimonioMeta / 1_000_000).toFixed(2).replace(".", ",")} mi`
      : moeda(projecao.patrimonioMeta);
  const chegada = projecao.erro
    ? "—"
    : projecao.anoChegada === null
    ? "Não alcançada"
    : `${projecao.mesDoAno}/${projecao.anoChegada}`;

  if (!carregado) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-360 items-center justify-center p-6">
        <p className="text-mut">Carregando seu painel...</p>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-white px-4 py-3 sm:px-6 lg:flex-nowrap lg:gap-12 lg:px-14 lg:py-0">
        <Link href="/" className="inline-flex min-w-0 items-center gap-2.5 no-underline">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="14" fill="#133F55" />
            <path d="M5 17.5h18" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
            <path d="M8.5 17.5a5.5 5.5 0 0 1 11 0" fill="#F0A33B" />
          </svg>
          <span className="font-display text-[22px] font-bold tracking-tight">Horizonte</span>
        </Link>
        <nav className="order-last flex basis-full justify-between gap-1.5 lg:order-none lg:flex-1 lg:justify-center lg:gap-8">
          <Link href="/dashboard" className="border-b-[3px] border-sun px-2 py-2 text-sm font-bold text-ink sm:px-3.5 sm:text-base lg:pb-5 lg:pt-6">Dashboard</Link>
          <Link href="/simulador" className="border-b-[3px] border-transparent px-2 py-2 text-sm text-mut hover:text-ink sm:px-3.5 sm:text-base lg:pb-5 lg:pt-6">Simulador</Link>
          <Link href="/metas" className="border-b-[3px] border-transparent px-2 py-2 text-sm text-mut hover:text-ink sm:px-3.5 sm:text-base lg:pb-5 lg:pt-6">Metas</Link>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-2.5 text-sm sm:text-base">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-sea text-sm font-bold text-white">U</span>
          <span>Usuário</span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-14">
        <div>
          <h1 className="font-display text-3xl tracking-[-0.02em] sm:text-[40px]">Olá, Usuário</h1>
          <p className="mt-1 text-[17px] text-mut">
            {projecao.erro
              ? "Confira os dados do seu plano para ver a projeção."
              : projecao.anosAteMeta === null
                ? `A meta não é alcançada no horizonte de ${HORIZONTE_PROJECAO_ANOS} anos.`
                : <>Você está a <span>{projecao.anosAteMeta}</span> anos da independência financeira.</>}
          </p>
        </div>

        {projecao.erro && <p role="alert" className="text-sm text-red-700">{projecao.erro}</p>}

        <div className="my-2 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
          <Indicador label="Patrimônio atual" valor={moeda(plano.patrimonio)} />
          <Indicador label="Aporte mensal" valor={moeda(plano.aporte)} />
          <Indicador label="Meta de renda" valor={`${moeda(plano.renda)}/mês`} />
          <div className="flex min-w-0 flex-col bg-white p-4 sm:p-6">
            <span className="text-sm text-mut">Chegada prevista</span>
            <b className="break-words font-display text-2xl tracking-[-0.02em] sm:text-[30px]">{chegada}</b>
            <small className="text-xs text-mut">
              {projecao.erro
                ? "Verifique os dados do plano"
                : projecao.idadeNaMeta === null
                  ? `Projeção limitada a ${HORIZONTE_PROJECAO_ANOS} anos`
                  : `aos ${projecao.idadeNaMeta} anos`}
            </small>
          </div>
        </div>

        <div className="grid min-w-0 grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)]">
          <section className="flex min-w-0 flex-col gap-4 rounded-xl border border-line bg-white p-5 sm:p-7">
            <h2 className="font-display text-[17px] font-bold">
              Seu caminho até {tituloMeta} (valores de hoje)
            </h2>
            <div className="relative mx-auto h-64 w-full min-w-0 sm:h-72">
              <DashboardChart
                patrimonio={projecao.patrimonio5Anos}
                meta={projecao.patrimonioMeta}
                anosAteMeta={projecao.anosAteMeta}
              />
            </div>
            <Link href="/simulador" className="text-sm font-bold text-sea underline underline-offset-2">
              Abrir no simulador
            </Link>
          </section>

          <section className="flex min-w-0 flex-col gap-5 rounded-xl border border-line bg-white p-5 sm:p-7">
            <h2 className="font-display text-[17px] font-bold">Próximas metas</h2>
            <div className="flex flex-col gap-5">
              {metasParaExibir.map((meta) => <MetaCard key={meta.id ?? meta.nome} meta={meta} />)}
            </div>
            <Link href="/metas" className="text-sm font-bold text-sea underline underline-offset-2">
              Ver todas as metas
            </Link>
          </section>
        </div>
      </main>

      <footer className="border-t border-line bg-white py-6 text-center text-xs text-mut">
        Resultados são estimativas e dependem do rendimento e da inflação informados. Não é recomendação de investimento.
      </footer>
    </div>
  );
}

function Indicador({ label, valor }: { label: string; valor: string }) {
  return (
    <div className="flex min-w-0 flex-col bg-white p-4 sm:p-6">
      <span className="text-sm text-mut">{label}</span>
      <b className="break-words font-display text-2xl tracking-[-0.02em] sm:text-[30px]">{valor}</b>
    </div>
  );
}

function MetaCard({ meta }: { meta: Meta }) {
  const progresso = meta.valorMeta > 0
    ? Math.min(100, Math.round((meta.valorAtual / meta.valorMeta) * 100))
    : 0;
  const previsao = formatarPrevisao(meta.dataDesejada);

  return (
    <div>
      <div className="flex flex-wrap justify-between gap-2 text-[15px]">
        <b className="break-words">{meta.nome}</b>
        <span className="break-words text-sm text-mut">{moeda(meta.valorAtual)} de {moeda(meta.valorMeta)}</span>
      </div>
      <div className="my-2 h-2 rounded-full bg-seas">
        <div className="h-full rounded-full bg-sea" style={{ width: `${progresso}%` }} />
      </div>
      <small className="text-mut">{previsao}</small>
    </div>
  );
}

function formatarPrevisao(data: string): string {
  const partes = /^(\d{4})-(\d{2})/.exec(data);
  if (!partes) return "";
  const ano = partes[1];
  const mes = Number(partes[2]);
  const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
  return mes >= 1 && mes <= 12 ? `Previsão: ${meses[mes - 1]}/${ano}` : "";
}
