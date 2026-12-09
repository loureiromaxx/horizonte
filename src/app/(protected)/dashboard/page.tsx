"use client";

import { useEffect, useMemo, useState } from "react";
import { DashboardChart } from "@/components/DashboardChart";
import { calcularPlanoCompleto, HORIZONTE_PROJECAO_ANOS } from "@/lib/calculos";
import type { Meta } from "@/types/meta";
import Link from "next/link";
import { useAuth } from "@/app/_context/AuthContext";
import { planoDoPerfil } from "@/lib/profile";
import { useMetas } from "@/hooks/useMetas";

const moeda = (valor: number) => Number(valor).toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export default function DashboardPage() {
  const { profile, loading } = useAuth();
  const plano = useMemo(() => planoDoPerfil(profile), [profile]);
  const { metas, carregando: carregandoMetas, carregar } = useMetas();
  const [erroMetas, setErroMetas] = useState(false);
  const nomeUsuario = profile?.nome.trim() || "Usuário";

  useEffect(() => {
    carregar().catch((error: unknown) => {
      console.error("Erro ao carregar as metas do dashboard.", error);
      setErroMetas(true);
    });
  }, [carregar]);

  const projecao = useMemo(() => calcularPlanoCompleto(plano), [plano]);
  const metasParaExibir = metas.slice(0, 3);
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

  if (loading) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-360 items-center justify-center p-6">
        <p className="text-mut">Carregando seu painel...</p>
      </main>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-14">
        <div>
          <h1 className="font-display text-3xl tracking-[-0.02em] sm:text-[40px]">Olá, {nomeUsuario}</h1>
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
              {carregandoMetas ? (
                <p className="text-sm text-mut">Carregando metas...</p>
              ) : metasParaExibir.length > 0 ? (
                metasParaExibir.map((meta) => <MetaCard key={meta.id} meta={meta} />)
              ) : erroMetas ? (
                <p role="alert" className="text-sm text-red-700">
                  Não foi possível carregar suas metas.
                </p>
              ) : (
                <p className="text-sm text-mut">Você ainda não criou metas pessoais.</p>
              )}
            </div>
            <Link href="/metas" className="text-sm font-bold text-sea underline underline-offset-2">
              Ver todas as metas
            </Link>
          </section>
        </div>
      </main>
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
