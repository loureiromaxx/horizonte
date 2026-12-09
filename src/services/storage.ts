import { supabase } from "./supabase";
import type { IMeta, INovaMeta, IProfile } from "@/types";

export async function getMetas() {
    
    const { data, error } = await supabase
    .from('metas')
    .select('*')
    .order('created_at', { ascending: false })

    if (error) throw error; 

    return data as IMeta[];
}

export async function addMeta(meta: INovaMeta) {
    const { data, error } = await supabase
    .from('metas')
    .insert(meta)
    .select()
    .single()

    if (error) throw error;

    return data as IMeta;
}

export async function updateMeta(id: string, meta: Partial<INovaMeta>) {
    if (Object.keys(meta).length === 0) {
        throw new Error("Nenhum dado foi informado para atualização.");
    }

    const { data, error } = await supabase
    .from('metas')
    .update(meta)
    .eq('id', id)
    .select()
    .single()

    if (error) throw error;

    return data as IMeta;
}

export async function deleteMeta(id: string) {
    const { error } = await supabase
    .from('metas')
    .delete()
    .eq('id', id)
    .select('id')
    .single()

    if (error) throw error;
}

export async function getProfile(id: string | undefined) {
    const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single();

    if (error) throw error;

    return data as IProfile;
}

export function isProfileCompleted(profile: IProfile) {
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