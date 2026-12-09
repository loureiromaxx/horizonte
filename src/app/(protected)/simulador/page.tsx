"use client";

import { useMemo, useState } from "react";
import { SimuladorChart } from "@/components/SimuladorChart";
import {
  calcularAporte25Anos,
  calcularPatrimonio,
  calcularPlanoCompleto,
} from "@/lib/calculos";
import type { Plano } from "@/types/plano";
import { useAuth } from "@/app/_context/AuthContext";
import { dadosPerfilDoPlano, planoDoPerfil } from "@/lib/profile";
import type { IProfile, IProfileInput } from "@/types";
import type { User } from "@supabase/supabase-js";

interface CamposForm {
  idade: string;
  patrimonio: string;
  aporte: string;
  renda: string;
  rendimento: string;
  inflacao: string;
}

interface ErrosForm {
  idade?: string;
  patrimonio?: string;
  aporte?: string;
  renda?: string;
  rendimento?: string;
  inflacao?: string;
}

const moeda = (valor: number) =>
  Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  });

function validarCampos(campos: CamposForm): ErrosForm {
  const erros: ErrosForm = {};

  if (campos.idade.trim() === "" || !Number.isFinite(Number(campos.idade))) {
    erros.idade = "Insira sua idade.";
  } else if (!Number.isInteger(Number(campos.idade))) {
    erros.idade = "Insira uma idade inteira.";
  } else if (Number(campos.idade) < 16 || Number(campos.idade) > 100) {
    erros.idade = "Insira uma idade entre 16 e 100 anos.";
  }

  if (
    campos.patrimonio.trim() === "" ||
    !Number.isFinite(Number(campos.patrimonio))
  ) {
    erros.patrimonio = "Insira o seu patrimônio atual.";
  } else if (Number(campos.patrimonio) < 0) {
    erros.patrimonio = "Insira um patrimônio igual ou maior que zero.";
  }

  if (campos.aporte.trim() === "" || !Number.isFinite(Number(campos.aporte))) {
    erros.aporte = "Insira o aporte mensal.";
  } else if (Number(campos.aporte) < 0) {
    erros.aporte = "Insira um aporte igual ou maior que zero.";
  }

  if (campos.renda.trim() === "" || !Number.isFinite(Number(campos.renda))) {
    erros.renda = "Insira a renda mensal desejada.";
  } else if (Number(campos.renda) <= 0) {
    erros.renda = "Insira uma renda mensal positiva.";
  }

  if (
    campos.rendimento.trim() === "" ||
    !Number.isFinite(Number(campos.rendimento))
  ) {
    erros.rendimento = "Insira o rendimento anual esperado.";
  } else if (Number(campos.rendimento) <= -100) {
    erros.rendimento = "O rendimento deve ser maior que -100%.";
  }

  if (
    campos.inflacao.trim() === "" ||
    !Number.isFinite(Number(campos.inflacao))
  ) {
    erros.inflacao = "Insira a inflação anual.";
  } else if (Number(campos.inflacao) < 0) {
    erros.inflacao = "A inflação não pode ser negativa.";
  }

  return erros;
}

interface SimuladorFormProps {
  profile: IProfile | null;
  user: User | null;
  saveProfile: (profile: IProfileInput) => Promise<IProfile>;
}

export default function SimuladorPage() {
  const auth = useAuth();

  if (auth.loading) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-[1440px] items-center justify-center p-6">
        <p className="text-mut">Carregando simulador...</p>
      </main>
    );
  }

  return (
    <SimuladorForm
      key={auth.user?.id ?? "sem-usuario"}
      profile={auth.profile}
      user={auth.user}
      saveProfile={auth.saveProfile}
    />
  );
}

function SimuladorForm({ profile, user, saveProfile }: SimuladorFormProps) {
  const planoInicial = planoDoPerfil(profile);
  const [planoSalvo, setPlanoSalvo] = useState<Plano>(planoInicial);
  const [campos, setCampos] = useState<CamposForm>(() => ({
    idade: String(planoInicial.idade),
    patrimonio: String(planoInicial.patrimonio),
    aporte: String(planoInicial.aporte),
    renda: String(planoInicial.renda),
    rendimento: String(planoInicial.rendimento),
    inflacao: String(planoInicial.inflacao),
  }));
  const [mensagemSalvo, setMensagemSalvo] = useState(false);
  const [erroSalvar, setErroSalvar] = useState<string | null>(null);
  const [salvando, setSalvando] = useState(false);

  const erros = useMemo(() => validarCampos(campos), [campos]);
  const formularioValido = Object.keys(erros).length === 0;

  const planoSimulado: Plano = useMemo(() => {
    if (!formularioValido) return planoSalvo;
    return {
      idade: Number(campos.idade),
      patrimonio: Number(campos.patrimonio),
      aporte: Number(campos.aporte),
      renda: Number(campos.renda),
      rendimento: Number(campos.rendimento),
      inflacao: Number(campos.inflacao),
    };
  }, [campos, formularioValido, planoSalvo]);

  const projecao = useMemo(
    () => calcularPlanoCompleto(planoSimulado),
    [planoSimulado]
  );

  const aporte25Anos = useMemo(() => {
    if (
      projecao.patrimonioMeta === null ||
      projecao.rentabilidadeRealMensal === null
    ) {
      return null;
    }
    return calcularAporte25Anos(
      projecao.patrimonioMeta,
      planoSimulado.patrimonio,
      projecao.rentabilidadeRealMensal
    );
  }, [projecao, planoSimulado.patrimonio]);

  const patrimonio25Anos = useMemo(() => {
    if (aporte25Anos === null || projecao.rentabilidadeRealMensal === null) {
      return [];
    }
    const anosProjecao = Math.min(45, Math.max(30, (projecao.anosAteMeta ?? 30) + 10));
    return calcularPatrimonio(
      planoSimulado.patrimonio,
      aporte25Anos,
      projecao.rentabilidadeRealMensal,
      anosProjecao
    );
  }, [aporte25Anos, planoSimulado.patrimonio, projecao]);

  const patrimonioEm30Anos = useMemo(() => {
    if (projecao.rentabilidadeRealMensal === null) return null;
    const serie30 = calcularPatrimonio(
      planoSimulado.patrimonio,
      planoSimulado.aporte,
      projecao.rentabilidadeRealMensal,
      30
    );
    return serie30[30] ?? null;
  }, [planoSimulado, projecao.rentabilidadeRealMensal]);

  function atualizarCampo(campo: keyof CamposForm, valor: string) {
    setMensagemSalvo(false);
    setErroSalvar(null);
    setCampos((anterior) => ({ ...anterior, [campo]: valor }));
  }

  async function handleSalvarPlano(e: React.FormEvent) {
    e.preventDefault();
    if (!formularioValido) return;

    const nome =
      profile?.nome.trim() ||
      (typeof user?.user_metadata.nome === "string"
        ? user.user_metadata.nome.trim()
        : "") ||
      user?.email?.split("@")[0] ||
      "Usuário";

    setSalvando(true);
    setMensagemSalvo(false);
    setErroSalvar(null);

    try {
      await saveProfile(dadosPerfilDoPlano(planoSimulado, nome));
      setPlanoSalvo(planoSimulado);
      setMensagemSalvo(true);
    } catch (error) {
      console.error("Erro ao salvar o plano.", error);
      setErroSalvar("Não foi possível salvar o plano. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-14">
        <div>
          <h1 className="font-display text-3xl tracking-[-0.02em] sm:text-[40px]">
            Simulador
          </h1>
          <p className="mt-1 text-[17px] text-mut">
            Mexa nos valores e veja o resultado mudar na hora.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
          <form
            onSubmit={handleSalvarPlano}
            noValidate
            className="flex flex-col gap-5 rounded-xl border border-line bg-white p-6 sm:p-7"
          >
            <h2 className="font-display text-[17px] font-bold">Seu plano</h2>

            <label htmlFor="idadeInput" className="flex flex-col gap-1.5 text-sm font-bold">
              <span>Idade (anos)</span>
              <input
                id="idadeInput"
                name="idadeInput"
                type="number"
                min={16}
                max={100}
                value={campos.idade}
                onChange={(e) => atualizarCampo("idade", e.target.value)}
                className="rounded-lg border-[1.5px] border-line bg-paper p-3 text-base font-normal text-ink outline-none focus:border-sea focus:bg-white"
              />
              {erros.idade && (
                <small className="text-xs font-medium text-red-600">{erros.idade}</small>
              )}
            </label>

            <label htmlFor="patrimonioInput" className="flex flex-col gap-1.5 text-sm font-bold">
              <span>Patrimônio atual (R$)</span>
              <input
                id="patrimonioInput"
                name="patrimonioInput"
                type="number"
                min={0}
                step="100"
                value={campos.patrimonio}
                onChange={(e) => atualizarCampo("patrimonio", e.target.value)}
                className="rounded-lg border-[1.5px] border-line bg-paper p-3 text-base font-normal text-ink outline-none focus:border-sea focus:bg-white"
              />
              {erros.patrimonio && (
                <small className="text-xs font-medium text-red-600">{erros.patrimonio}</small>
              )}
            </label>

            <label htmlFor="aporteInput" className="flex flex-col gap-1.5 text-sm font-bold">
              <span>Aporte mensal (R$)</span>
              <input
                id="aporteInput"
                name="aporteInput"
                type="number"
                min={0}
                step="50"
                value={campos.aporte}
                onChange={(e) => atualizarCampo("aporte", e.target.value)}
                className="rounded-lg border-[1.5px] border-line bg-paper p-3 text-base font-normal text-ink outline-none focus:border-sea focus:bg-white"
              />
              {erros.aporte && (
                <small className="text-xs font-medium text-red-600">{erros.aporte}</small>
              )}
            </label>

            <label htmlFor="rendaInput" className="flex flex-col gap-1.5 text-sm font-bold">
              <span>Renda mensal desejada (R$)</span>
              <input
                id="rendaInput"
                name="rendaInput"
                type="number"
                min={1}
                step="100"
                value={campos.renda}
                onChange={(e) => atualizarCampo("renda", e.target.value)}
                className="rounded-lg border-[1.5px] border-line bg-paper p-3 text-base font-normal text-ink outline-none focus:border-sea focus:bg-white"
              />
              {erros.renda && (
                <small className="text-xs font-medium text-red-600">{erros.renda}</small>
              )}
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label htmlFor="rendimentoInput" className="flex flex-col gap-1.5 text-sm font-bold">
                <span>Rendimento (% ano)</span>
                <input
                  id="rendimentoInput"
                  name="rendimentoInput"
                  type="number"
                  step="0.1"
                  value={campos.rendimento}
                  onChange={(e) => atualizarCampo("rendimento", e.target.value)}
                  className="rounded-lg border-[1.5px] border-line bg-paper p-3 text-base font-normal text-ink outline-none focus:border-sea focus:bg-white"
                />
                {erros.rendimento && (
                  <small className="text-xs font-medium text-red-600">{erros.rendimento}</small>
                )}
              </label>

              <label htmlFor="inflacaoInput" className="flex flex-col gap-1.5 text-sm font-bold">
                <span>Inflação (% ano)</span>
                <input
                  id="inflacaoInput"
                  name="inflacaoInput"
                  type="number"
                  min={0}
                  step="0.1"
                  value={campos.inflacao}
                  onChange={(e) => atualizarCampo("inflacao", e.target.value)}
                  className="rounded-lg border-[1.5px] border-line bg-paper p-3 text-base font-normal text-ink outline-none focus:border-sea focus:bg-white"
                />
                {erros.inflacao && (
                  <small className="text-xs font-medium text-red-600">{erros.inflacao}</small>
                )}
              </label>
            </div>

            <small className="-mt-2 text-xs font-normal text-mut">
              Usamos a inflação para mostrar tudo em valores de hoje.
            </small>

            <button
              type="submit"
              disabled={!formularioValido || salvando}
              className="mt-1 cursor-pointer rounded-full bg-sea-dark py-3.5 text-center font-bold text-white transition-colors hover:bg-sea disabled:cursor-not-allowed disabled:opacity-50"
            >
              {salvando ? "Salvando..." : "Atualizar meu plano"}
            </button>

            {erroSalvar && (
              <p role="alert" className="text-center text-xs font-medium text-red-600">
                {erroSalvar}
              </p>
            )}

            {mensagemSalvo && (
              <p className="text-center text-xs font-medium text-[#2B8A68]">
                Plano atualizado! Dashboard e Metas já refletem os novos valores.
              </p>
            )}
          </form>

          <section className="flex min-w-0 flex-col gap-5 rounded-xl border border-line bg-white p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-[17px] font-bold">
                Evolução do patrimônio (valores de hoje)
              </h2>
              {projecao.patrimonioMeta !== null && (
                <span className="text-xs font-bold text-[#B87410]">
                  Meta de independência: {moeda(projecao.patrimonioMeta)}
                </span>
              )}
            </div>

            <div className="relative h-72 w-full sm:h-80">
              <SimuladorChart
                patrimonioAtual={projecao.patrimonio5Anos}
                patrimonio25Anos={patrimonio25Anos}
                meta={projecao.patrimonioMeta}
                anosAteMeta={projecao.anosAteMeta}
              />
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mut">
              <span className="inline-flex items-center">
                <i className="mr-2 inline-block h-1 w-3.5 rounded bg-[#1D5B78]" />
                Plano atual ({moeda(planoSimulado.aporte)} por mês)
              </span>
              {aporte25Anos !== null && (
                <span className="inline-flex items-center">
                  <i className="mr-2 inline-block h-1 w-3.5 rounded bg-[#2B8A68]" />
                  Para chegar em 25 anos ({moeda(aporte25Anos)} por mês)
                </span>
              )}
            </div>

            <div className="mt-2 grid grid-cols-1 gap-6 border-t border-line pt-5 md:grid-cols-3">
              <div>
                <span className="mb-1 block text-sm text-mut">
                  Com o plano atual você chega em
                </span>
                <b className="font-display text-[26px]">
                  {projecao.anosAteMeta === null
                    ? "Mais de 45 anos"
                    : `${projecao.anosAteMeta} ${projecao.anosAteMeta === 1 ? "ano" : "anos"}`}
                </b>
                {projecao.mesDoAno && projecao.anoChegada && (
                  <small className="mt-0.5 block text-xs text-mut">
                    {projecao.mesDoAno}/{projecao.anoChegada} (aos {projecao.idadeNaMeta} anos)
                  </small>
                )}
              </div>

              <div>
                <span className="mb-1 block text-sm text-mut">
                  Patrimônio em 30 anos
                </span>
                <b className="font-display text-[26px]">
                  {patrimonioEm30Anos === null ? "—" : moeda(patrimonioEm30Anos)}
                </b>
              </div>

              <div>
                <span className="mb-1 block text-sm text-mut">
                  Aportes até a meta
                </span>
                <b className="font-display text-[26px]">
                  {projecao.totalAportado === null ? "—" : moeda(projecao.totalAportado)}
                </b>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
