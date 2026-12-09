export interface IMeta {
    id: string;
    user_id: string;
    nome: string;
    valor_objetivo: number;
    valor_atual: number;
    data_limite: string;
    created_at: string;
    updated_at: string;
}

export type INovaMeta = Omit<IMeta, 'created_at'| 'updated_at' | 'id' | 'user_id'>;

export interface IProfile {
    id: string;
    nome: string;
    idade: number | null;
    renda_mensal: number | null;
    patrimonio_atual: number | null;
    aporte_mensal: number | null;
    rendimento_anual: number | null;
    inflacao_anual: number | null;
    created_at: string;
    updated_at: string;
}

export type IProfileInput = Omit<IProfile, "id" | "created_at" | "updated_at">;