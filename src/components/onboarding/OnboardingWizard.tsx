"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/_context/AuthContext";
import OnboardingStepper from "./OnboardingStepper";
import PassoForm from "./PassoForm";
import type { IProfile, IProfileInput } from "@/types";
import type { User } from "@supabase/supabase-js";
import {
  PASSOS,
  montarPlano,
  type Respostas,
} from "@/lib/onboarding";
import { dadosPerfilDoPlano } from "@/lib/profile";

export default function OnboardingWizard() {
  const auth = useAuth();

  if (auth.loading) {
    return (
      <>
        <aside className="lg:border-r lg:border-line lg:pr-8">
          <OnboardingStepper passos={PASSOS} passoAtual={0} />
        </aside>
        <main className="flex max-w-[640px] flex-col justify-center gap-5">
          <p className="text-mut">Carregando...</p>
        </main>
      </>
    );
  }

  return (
    <OnboardingWizardForm
      key={auth.user?.id ?? "sem-usuario"}
      user={auth.user}
      profile={auth.profile}
      profileError={auth.profileError}
      saveProfile={auth.saveProfile}
    />
  );
}

interface OnboardingWizardFormProps {
  user: User | null;
  profile: IProfile | null;
  profileError: string | null;
  saveProfile: (profile: IProfileInput) => Promise<IProfile>;
}

function OnboardingWizardForm({
  user,
  profile,
  profileError,
  saveProfile,
}: OnboardingWizardFormProps) {
  const router = useRouter();
  const [passoAtual, definirPassoAtual] = useState(0);
  const [respostas, definirRespostas] = useState<Respostas>(() => ({
    renda: profile?.renda_mensal?.toString() ?? "",
    idade: profile?.idade?.toString() ?? "",
    patrimonio: profile?.patrimonio_atual?.toString() ?? "",
    aporte: profile?.aporte_mensal?.toString() ?? "",
    rendimento: profile?.rendimento_anual?.toString() ?? "",
  }));

  const passo = PASSOS[passoAtual];
  const ehUltimo = passoAtual === PASSOS.length - 1;

  function alterarResposta(valor: string) {
    const atualizadas = { ...respostas, [passo.id]: valor };
    definirRespostas(atualizadas);
  }

  async function avancar(valor: number): Promise<string | void> {
    if (!ehUltimo) {
      definirPassoAtual((atual) => atual + 1);
      return;
    }

    const planoBase = montarPlano({ ...respostas, [passo.id]: String(valor) });
    const plano = {
      ...planoBase,
      inflacao: profile?.inflacao_anual ?? planoBase.inflacao,
    };
    const nome =
      profile?.nome.trim() ||
      (typeof user?.user_metadata.nome === "string"
        ? user.user_metadata.nome.trim()
        : "") ||
      user?.email?.split("@")[0] ||
      "Usuário";

    try {
      await saveProfile(dadosPerfilDoPlano(plano, nome));
    } catch (error) {
      console.error("Erro ao salvar os dados do onboarding.", error);
      return "Não foi possível salvar seus dados. Tente novamente.";
    }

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
        {profileError && (
          <p role="alert" className="text-sm text-red-700">
            {profileError}
          </p>
        )}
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
      </main>
    </>
  );
}
