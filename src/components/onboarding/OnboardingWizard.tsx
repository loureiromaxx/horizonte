"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import OnboardingStepper from "./OnboardingStepper";
import PassoForm from "./PassoForm";
import {
  PASSOS,
  RESPOSTAS_VAZIAS,
  carregarRascunho,
  montarPlano,
  removerRascunho,
  salvarPlano,
  salvarRascunho,
  type Respostas,
} from "@/lib/onboarding";

export default function OnboardingWizard() {
  const router = useRouter();
  const [passoAtual, definirPassoAtual] = useState(0);
  const [respostas, definirRespostas] = useState<Respostas>(RESPOSTAS_VAZIAS);
  const [carregado, definirCarregado] = useState(false);

  // O localStorage só existe no navegador: o rascunho é lido após montar.
  useEffect(() => {
    definirRespostas(carregarRascunho());
    definirCarregado(true);
  }, []);

  const passo = PASSOS[passoAtual];
  const ehUltimo = passoAtual === PASSOS.length - 1;

  function alterarResposta(valor: string) {
    const atualizadas = { ...respostas, [passo.id]: valor };
    definirRespostas(atualizadas);
    salvarRascunho(atualizadas);
  }

  function avancar(): string | void {
    if (!ehUltimo) {
      definirPassoAtual((atual) => atual + 1);
      return;
    }

    if (!salvarPlano(montarPlano(respostas))) {
      return "Não foi possível salvar o plano neste navegador. Verifique se o armazenamento local está liberado.";
    }

    removerRascunho();
    router.push("/dashboard");
  }

  function voltar() {
    definirPassoAtual((atual) => Math.max(0, atual - 1));
  }

  return (
    <>
      <aside className="lg:border-r lg:border-line lg:pr-8">
        <OnboardingStepper passos={PASSOS} passoAtual={passoAtual} />
      </aside>

      <main className="flex max-w-[640px] flex-col justify-center gap-5">
        {carregado ? (
          <PassoForm
            key={passo.id}
            passo={passo}
            valorInicial={respostas[passo.id]}
            patrimonio={respostas.patrimonio}
            ehPrimeiro={passoAtual === 0}
            ehUltimo={ehUltimo}
            onAlterar={alterarResposta}
            onVoltar={voltar}
            onAvancar={avancar}
          />
        ) : (
          <p className="text-mut">Carregando...</p>
        )}
      </main>
    </>
  );
}
