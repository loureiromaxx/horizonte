import { supabase } from "./supabase";
import type { IMeta, INovaMeta, IProfile, IProfileInput } from "@/types";

export async function getMetas(userId: string): Promise<IMeta[]> {
    
    const { data, error } = await supabase
    .from('metas')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

    if (error) throw error; 

    return data as IMeta[];
}

export async function addMeta(userId: string, meta: INovaMeta): Promise<IMeta> {
    const { data, error } = await supabase
    .from('metas')
    .insert({ ...meta, user_id: userId })
    .select()
    .single()

    if (error) throw error;

    return data as IMeta;
}

export async function updateMeta(
    userId: string,
    id: string,
    meta: Partial<INovaMeta>
): Promise<IMeta> {
    if (Object.keys(meta).length === 0) {
        throw new Error("Nenhum dado foi informado para atualização.");
    }

    const { data, error } = await supabase
    .from('metas')
    .update(meta)
    .eq('id', id)
    .eq('user_id', userId)
    .select()
    .single()

    if (error) throw error;

    return data as IMeta;
}

export async function deleteMeta(userId: string, id: string): Promise<void> {
    const { error } = await supabase
    .from('metas')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)
    .select('id')
    .single()

    if (error) throw error;
}

export async function getProfile(id: string | undefined): Promise<IProfile | null> {
    if (!id) return null;

    const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();

    if (error) throw error;

    return data as IProfile | null;
}

export async function upsertProfile(
    id: string,
    profile: IProfileInput
): Promise<IProfile> {
    const { data, error } = await supabase
    .from('profiles')
    .upsert({ id, ...profile }, { onConflict: 'id' })
    .select()
    .single();

    if (error) throw error;

    return data as IProfile;
}

export function isProfileCompleted(profile: IProfile | null) {
    if (!profile) return false;

    return (
        profile.nome.trim() !== '' &&
        profile.idade !== null &&
        profile.aporte_mensal !== null &&
        profile.inflacao_anual !== null &&
        profile.patrimonio_atual !== null &&
        profile.renda_mensal !== null &&
        profile.rendimento_anual !== null
    )
}