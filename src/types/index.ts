export interface IMeta {
    id: string;
    user_id: string;
    nome: string;
    valor_objetivo: number;
    valor_atual: number;
    aporte_mensal: number;
    data_limite: string;
    created_at: string;
    updated_at: string;
}

export type INovaMeta = Omit<IMeta, 'created_at'| 'updated_at' | 'id' | 'user_id'>;