"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  criarSchemaPasso,
  type Passo,
  type PassoEntrada,
  type PassoSaida,
} from "@/lib/onboarding";

interface PassoFormProps {
  passo: Passo;
  valorInicial: string;
  /** Patrimônio já informado, usado na validação do aporte. */
  patrimonio: string;
  ehPrimeiro: boolean;
  ehUltimo: boolean;
  onAlterar: (valor: string) => void;
  onVoltar: () => void;
  /** Recebe o valor já validado. Retorna uma mensagem se não for possível avançar. */
  onAvancar: (valor: number) => string | void | Promise<string | void>;
}

export default function PassoForm({
  passo,
  valorInicial,
  patrimonio,
  ehPrimeiro,
  ehUltimo,
  onAlterar,
  onVoltar,
  onAvancar,
}: PassoFormProps) {
  const schema = useMemo(() => criarSchemaPasso(passo.id, patrimonio), [passo.id, patrimonio]);

  const {
    register,
    handleSubmit,
    setError,
    clearErrors,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<PassoEntrada, unknown, PassoSaida>({
    resolver: zodResolver(schema),
    defaultValues: { valor: valorInicial },
    // O erro aparece ao enviar e some assim que o usuário volta a digitar.
    mode: "onSubmit",
    reValidateMode: "onSubmit",
  });

  useEffect(() => {
    setFocus("valor");
  }, [setFocus]);

  const erro = errors.valor?.message;
  const tituloId = `onboarding-${passo.id}-titulo`;
  const mensagemId = `onboarding-${passo.id}-mensagem`;

  const enviar = handleSubmit(async ({ valor }) => {
    const mensagem = await onAvancar(valor);
    if (mensagem) setError("valor", { type: "manual", message: mensagem });
  });

  return (
    <form noValidate onSubmit={enviar} className="flex flex-col gap-5">
      <h2
        id={tituloId}
        className="font-display text-[32px] leading-[1.1] tracking-[-0.02em] md:text-[42px]"
      >
        {passo.titulo}
      </h2>

      <div className="flex flex-col gap-1">
        <div
          className={`flex items-baseline gap-3 rounded-xl border-2 bg-white p-5 transition-colors ${
            erro ? "border-red-500" : "border-sea"
          }`}
        >
          {passo.prefixo && <span className="text-[26px] text-mut">{passo.prefixo}</span>}

          <input
            type="text"
            inputMode={passo.id === "idade" ? "numeric" : "decimal"}
            autoComplete="off"
            placeholder={passo.placeholder}
            aria-labelledby={tituloId}
            aria-describedby={mensagemId}
            aria-invalid={erro ? true : undefined}
            className="w-full min-w-0 bg-transparent font-display text-[40px] font-bold outline-none md:text-[56px]"
            {...register("valor", {
              onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                onAlterar(e.target.value);
                clearErrors("valor");
              },
            })}
          />

          {passo.sufixo && <span className="ml-auto whitespace-nowrap text-mut">{passo.sufixo}</span>}
        </div>

        {erro ? (
          <span id={mensagemId} role="alert" className="mt-1 px-1 text-sm font-medium text-red-500">
            {erro}
          </span>
        ) : (
          <p id={mensagemId} className="mt-1 px-1 text-sm text-mut">
            {passo.dica}
          </p>
        )}
      </div>

      <div className="mt-2 flex gap-3.5">
        {!ehPrimeiro && (
          <button
            type="button"
            onClick={onVoltar}
            className="rounded-full border-[1.5px] border-sea-dark px-7 py-3.5 font-bold text-sea-dark transition-colors hover:bg-seas"
          >
            Voltar
          </button>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-sea-dark px-7 py-3.5 font-bold text-white transition-colors hover:bg-sea disabled:opacity-60"
        >
          {ehUltimo ? "Ver meu plano" : "Continuar"}
        </button>
      </div>
    </form>
  );
}
