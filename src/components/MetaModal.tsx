"use client";

import { useEffect, useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { metaSchema, type MetaFormValues } from "@/schemas/meta";
import { calcularAporteNecessario } from "@/lib/calculos";
import { formatarMoeda } from "@/lib/formatadores";
import type { Meta } from "@/types/meta";

interface MetaModalProps {
  aberto: boolean;
  metaEmEdicao: Meta | null;
  rentabilidadeRealMensal: number | null;
  erroSalvamento: string | null;
  aoFechar: () => void;
  aoSalvar: (
    dados: MetaFormValues,
    idEdicao?: string
  ) => void | Promise<void>;
}

function mesFuturoPadrao(): string {
  const hoje = new Date();
  const ano = hoje.getFullYear() + 1;
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  return `${ano}-${mes}`;
}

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

export function MetaModal({
  aberto,
  metaEmEdicao,
  rentabilidadeRealMensal,
  erroSalvamento,
  aoFechar,
  aoSalvar,
}: MetaModalProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<MetaFormValues>({
    resolver: zodResolver(metaSchema),
    defaultValues: {
      nome: "",
      valorMeta: undefined,
      valorAtual: 0,
      dataDesejada: mesFuturoPadrao(),
    },
  });

  useEffect(() => {
    if (!aberto) return;

    if (metaEmEdicao) {
      reset({
        nome: metaEmEdicao.nome,
        valorMeta: metaEmEdicao.valorMeta,
        valorAtual: metaEmEdicao.valorAtual,
        dataDesejada: metaEmEdicao.dataDesejada,
      });
    } else {
      reset({
        nome: "",
        valorMeta: undefined,
        valorAtual: 0,
        dataDesejada: mesFuturoPadrao(),
      });
    }
  }, [aberto, metaEmEdicao, reset]);

  useEffect(() => {
    if (!aberto) return;

    function aoPressionarTecla(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        aoFechar();
      }
    }

    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [aberto, aoFechar]);

  const valorMetaObservado = useWatch({ control, name: "valorMeta" });
  const valorAtualObservado = useWatch({ control, name: "valorAtual" });
  const dataDesejadaObservada = useWatch({ control, name: "dataDesejada" });

  const simulacaoAporte = useMemo(() => {
    const meses = mesesAteData(dataDesejadaObservada ?? "");

    if (
      meses === null ||
      meses <= 0 ||
      rentabilidadeRealMensal === null ||
      !Number.isFinite(valorMetaObservado) ||
      valorMetaObservado <= 0 ||
      !Number.isFinite(valorAtualObservado) ||
      valorAtualObservado < 0
    ) {
      return null;
    }

    const aporte = calcularAporteNecessario(
      valorMetaObservado,
      valorAtualObservado,
      rentabilidadeRealMensal,
      meses
    );

    return { aporte, meses };
  }, [
    valorMetaObservado,
    valorAtualObservado,
    dataDesejadaObservada,
    rentabilidadeRealMensal,
  ]);

  if (!aberto) return null;

  async function onSubmit(dados: MetaFormValues) {
    await aoSalvar(dados, metaEmEdicao?.id);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={aoFechar}
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal-meta"
    >
      <div
        className="w-full max-w-lg rounded-[20px] border border-line bg-white p-6 shadow-[0_24px_48px_-28px_rgba(19,63,85,0.4)] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2
            id="titulo-modal-meta"
            className="font-display text-2xl font-bold tracking-tight"
          >
            {metaEmEdicao ? "Editar meta" : "Nova meta"}
          </h2>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar modal"
            className="rounded-lg px-2.5 py-1 text-sm font-bold text-mut hover:bg-seas hover:text-ink"
          >
            ✕
          </button>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex flex-col gap-4"
        >
          <div>
            <label
              htmlFor="nome"
              className="mb-1.5 block text-sm font-bold text-ink"
            >
              Nome da meta
            </label>
            <input
              id="nome"
              type="text"
              placeholder="Ex.: Intercâmbio, Carro, Reserva"
              {...register("nome")}
              className="w-full rounded-lg border-[1.5px] border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-sea"
            />
            {errors.nome && (
              <p role="alert" className="mt-1 text-xs text-red-700">
                {errors.nome.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="valorMeta"
                className="mb-1.5 block text-sm font-bold text-ink"
              >
                Valor da meta (R$)
              </label>
              <input
                id="valorMeta"
                type="number"
                step="100"
                min="1"
                placeholder="40000"
                {...register("valorMeta", { valueAsNumber: true })}
                className="w-full rounded-lg border-[1.5px] border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-sea"
              />
              {errors.valorMeta && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.valorMeta.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="valorAtual"
                className="mb-1.5 block text-sm font-bold text-ink"
              >
                Já tenho guardado (R$)
              </label>
              <input
                id="valorAtual"
                type="number"
                step="100"
                min="0"
                placeholder="0"
                {...register("valorAtual", { valueAsNumber: true })}
                className="w-full rounded-lg border-[1.5px] border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-sea"
              />
              {errors.valorAtual && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.valorAtual.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="dataDesejada"
              className="mb-1.5 block text-sm font-bold text-ink"
            >
              Data desejada (mês/ano)
            </label>
            <input
              id="dataDesejada"
              type="month"
              {...register("dataDesejada")}
              className="w-full rounded-lg border-[1.5px] border-line bg-white px-3 py-2.5 text-sm outline-none focus:border-sea"
            />
            {errors.dataDesejada && (
              <p role="alert" className="mt-1 text-xs text-red-700">
                {errors.dataDesejada.message}
              </p>
            )}
          </div>

          {erroSalvamento && (
            <p role="alert" className="text-sm text-red-700">
              {erroSalvamento}
            </p>
          )}

          {simulacaoAporte !== null && simulacaoAporte.aporte !== null && (
            <div className="rounded-l-sm rounded-r-[10px] border-l-4 border-sun bg-sun-soft px-3.5 py-3 text-sm">
              {simulacaoAporte.aporte === 0 ? (
                <span>
                  Você já possui o valor necessário para atingir essa meta no
                  prazo escolhido.
                </span>
              ) : (
                <span>
                  Guarde cerca de{" "}
                  <b>{formatarMoeda(simulacaoAporte.aporte)} por mês</b>{" "}
                  durante {simulacaoAporte.meses}{" "}
                  {simulacaoAporte.meses === 1 ? "mês" : "meses"} para chegar a
                  tempo.
                </span>
              )}
            </div>
          )}

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={aoFechar}
              className="rounded-xl border border-line bg-white px-4 py-2.5 text-sm font-bold text-mut hover:text-ink"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-xl bg-sea px-5 py-2.5 text-sm font-bold text-white transition hover:opacity-95"
            >
              {metaEmEdicao ? "Salvar alterações" : "Criar meta"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}