import { supabase } from "./supabase";
import { IMeta, INovaMeta } from "@/types";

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

    if (error) throw error;
}