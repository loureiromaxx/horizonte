"use client";

import { useEffect, useMemo, useState } from "react";
import { MetaModal } from "@/components/MetaModal";
import { useMetas } from "@/hooks/useMetas";
import { usePlano } from "@/hooks/usePlano";
import {
  calcularAporteNecessario,
  calcularPlanoCompleto,
} from "@/lib/calculos";
import { formatarMoeda, formatarPrevisao } from "@/lib/formatadores";
import { calcularMarcos } from "@/lib/marcos";
import type { MetaFormValues } from "@/schemas/meta";
import type { Meta } from "@/types/meta";

function mesesAteData(dataStr: string): number | null {
  const match = /^(\d{4})-(0[1-9]|1[0-2])$/.exec(dataStr);
  if (!match) return null;

  const anoAlvo = Number(match[1]);
  const mesAlvo = Number(match[2]);

  const hoje = new Date();
  const anoAtual = hoje.getFullYear();
  const mesAtual = hoje.getMonth() + 1;

  return (anoAlvo - anoAtual) * 12 + (mesAlvo - mesAtual);
}

export default function MetasPage() {
  const {
    metas,
    carregando: carregandoMetas,
    carregar,
    criar,
    atualizar,
    excluir,
  } = useMetas();
  const { plano } = usePlano();

  const [modalAberto, setModalAberto] = useState(false);
  const [metaEmEdicao, setMetaEmEdicao] = useState<Meta | null>(null);
  const [mensagemFeedback, setMensagemFeedback] = useState<string | null>(null);
  const [erroSalvamentoMeta, setErroSalvamentoMeta] = useState<string | null>(null);
  const [erroCarregamentoMetas, setErroCarregamentoMetas] = useState(false);

  const calculosPlano = useMemo(() => calcularPlanoCompleto(plano), [plano]);
  const marcos = useMemo(() => calcularMarcos(plano), [plano]);

  useEffect(() => {
    carregar().catch((error: unknown) => {
      console.error("Erro ao carregar as metas.", error);
      setErroCarregamentoMetas(true);
      setMensagemFeedback("Ocorreu um erro ao carregar suas metas. Tente novamente.");
    });
  }, [carregar]);

  function abrirModalCriacao() {
    setErroSalvamentoMeta(null);
    setMetaEmEdicao(null);
    setModalAberto(true);
  }

  function abrirModalEdicao(meta: Meta) {
    setErroSalvamentoMeta(null);
    setMetaEmEdicao(meta);
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setMetaEmEdicao(null);
    setErroSalvamentoMeta(null);
  }

  async function handleSalvarMeta(dados: MetaFormValues, idEdicao?: string) {
    setErroSalvamentoMeta(null);
    if (idEdicao) {
      try {
        await atualizar(idEdicao, dados);
        setMensagemFeedback(`Meta "${dados.nome}" atualizada com sucesso.`);
      } catch (error) {
        console.error("Erro ao atualizar a meta.", error);
        setErroSalvamentoMeta("Ocorreu um erro ao atualizar a meta. Tente novamente.");
        return;
      }
    } else {
      try {
        await criar(dados);
        setMensagemFeedback(`Meta "${dados.nome}" adicionada ao seu plano.`);
      } catch (error) {
        console.error("Erro ao criar a meta.", error);
        setErroSalvamentoMeta("Ocorreu um erro ao criar a meta. Tente novamente.");
        return;
      }
    }
    fecharModal();
  }

  async function handleExcluirMeta(meta: Meta) {
    try {
      await excluir(meta.id);
      setMensagemFeedback(`Meta "${meta.nome}" removida.`);
    } catch (error) {
      console.error("Erro ao remover a meta.", error);
      setMensagemFeedback("Ocorreu um erro inesperado ao remover a meta. Tente novamente.");
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-8 p-4 sm:p-6 lg:p-14">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-[-0.02em] sm:text-[40px]">
            Suas metas
          </h1>
          <p className="mt-1 text-[17px] text-mut">
            Acompanhe os marcos do seu patrimônio e crie objetivos pessoais com
            prazo definido.
          </p>
        </div>

        <button
          type="button"
          onClick={abrirModalCriacao}
          disabled={carregandoMetas}
          className="rounded-xl bg-sea px-5 py-3 text-sm font-bold text-white transition hover:opacity-95"
        >
          + Nova meta
        </button>
      </div>

      {mensagemFeedback && (
        <div
          role="status"
          className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white px-4 py-3 text-sm"
        >
          <span>{mensagemFeedback}</span>
          <button
            type="button"
            onClick={() => setMensagemFeedback(null)}
            className="font-bold text-sea underline underline-offset-2"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Seção 1: Metas pessoais */}
      <section className="flex min-w-0 flex-col gap-5 rounded-xl border border-line bg-white p-5 sm:p-7">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold">
            Metas pessoais ({metas.length})
          </h2>
        </div>

        {carregandoMetas ? (
          <p className="text-sm text-mut">Carregando metas...</p>
        ) : metas.length === 0 && erroCarregamentoMetas ? (
          <p role="alert" className="text-sm text-red-700">
            Não foi possível carregar suas metas.
          </p>
        ) : metas.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-line p-8 text-center">
            <p className="max-w-md text-sm text-mut">
              Você ainda não criou nenhuma meta pessoal. Cadastre um objetivo
              como intercâmbio, carro ou viagem para calcular quanto guardar por
              mês.
            </p>
            <button
              type="button"
              onClick={abrirModalCriacao}
              className="rounded-xl border border-line bg-white px-4 py-2 text-sm font-bold text-sea hover:bg-seas"
            >
              Criar primeira meta
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {metas.map((meta) => {
              const progresso =
                meta.valorMeta > 0
                  ? Math.min(
                      100,
                      Math.round((meta.valorAtual / meta.valorMeta) * 100)
                    )
                  : 0;

              const meses = mesesAteData(meta.dataDesejada);
              const aporteMensal =
                meses !== null &&
                meses > 0 &&
                calculosPlano.rentabilidadeRealMensal !== null
                  ? calcularAporteNecessario(
                      meta.valorMeta,
                      meta.valorAtual,
                      calculosPlano.rentabilidadeRealMensal,
                      meses
                    )
                  : null;

              return (
                <article
                  key={meta.id}
                  className="flex flex-col justify-between rounded-xl border border-line p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-bold">
                          {meta.nome}
                        </h3>
                        <p className="text-xs text-mut">
                          {formatarPrevisao(meta.dataDesejada)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 text-xs font-bold">
                        <button
                          type="button"
                          onClick={() => abrirModalEdicao(meta)}
                          className="text-sea underline underline-offset-2"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleExcluirMeta(meta)}
                          className="text-red-700 underline underline-offset-2"
                        >
                          Excluir
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
                      <span className="text-mut">
                        {formatarMoeda(meta.valorAtual)} de{" "}
                        {formatarMoeda(meta.valorMeta)}
                      </span>
                      <span className="font-bold">{progresso}%</span>
                    </div>

                    <div className="my-2 h-2.5 rounded-full bg-seas">
                      <div
                        className="h-full rounded-full bg-sun transition-all"
                        style={{ width: `${progresso}%` }}
                      />
                    </div>
                  </div>

                  {aporteMensal !== null && (
                    <p className="mt-3 rounded-lg bg-paper-dark px-3 py-2 text-xs text-mut">
                      {aporteMensal === 0
                        ? "Meta já coberta pelo valor atual."
                        : `Aporte estimado para o prazo: ${formatarMoeda(aporteMensal)}/mês`}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Seção 2: Marcos automáticos do patrimônio */}
      <section className="flex min-w-0 flex-col gap-5 rounded-xl border border-line bg-white p-5 sm:p-7">
        <div>
          <h2 className="font-display text-xl font-bold">
            Marcos do seu patrimônio
          </h2>
          <p className="mt-0.5 text-sm text-mut">
            Calculados automaticamente com base no seu patrimônio e aporte
            mensal atuais.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {marcos.map((marco) => (
            <div
              key={marco.nome}
              className="rounded-xl border border-line p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <b className="text-sm">{marco.nome}</b>
                <span className="whitespace-nowrap text-xs font-bold text-mut">
                  {marco.previsao}
                </span>
              </div>

              <div className="my-2.5 h-2 rounded-full bg-seas">
                <div
                  className="h-full rounded-full bg-sea transition-all"
                  style={{ width: `${marco.percentual}%` }}
                />
              </div>

              <div className="flex justify-between text-xs text-mut">
                <span>
                  {formatarMoeda(marco.patrimonioAtual)} de{" "}
                  {formatarMoeda(marco.valor)}
                </span>
                <span>{marco.percentual}%</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <MetaModal
        aberto={modalAberto}
        metaEmEdicao={metaEmEdicao}
        rentabilidadeRealMensal={calculosPlano.rentabilidadeRealMensal}
        erroSalvamento={erroSalvamentoMeta}
        aoFechar={fecharModal}
        aoSalvar={handleSalvarMeta}
      />
    </main>
  );
}
