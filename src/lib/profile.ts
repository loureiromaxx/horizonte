import type { IProfile, IProfileInput } from "@/types";
import type { Plano } from "@/types/plano";
import { PLANO_PADRAO } from "@/lib/dashboard-data";

export function planoDoPerfil(profile: IProfile | null): Plano {
  return {
    renda: profile?.renda_mensal ?? PLANO_PADRAO.renda,
    idade: profile?.idade ?? PLANO_PADRAO.idade,
    patrimonio: profile?.patrimonio_atual ?? PLANO_PADRAO.patrimonio,
    aporte: profile?.aporte_mensal ?? PLANO_PADRAO.aporte,
    rendimento: profile?.rendimento_anual ?? PLANO_PADRAO.rendimento,
    inflacao: profile?.inflacao_anual ?? PLANO_PADRAO.inflacao,
  };
}

export function dadosPerfilDoPlano(plano: Plano, nome: string): IProfileInput {
  return {
    nome,
    renda_mensal: plano.renda,
    idade: plano.idade,
    patrimonio_atual: plano.patrimonio,
    aporte_mensal: plano.aporte,
    rendimento_anual: plano.rendimento,
    inflacao_anual: plano.inflacao,
  };
}
