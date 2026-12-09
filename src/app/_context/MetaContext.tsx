'use client';

import { getMetas, addMeta, updateMeta, deleteMeta } from "@/services/storage";
import type { IMeta, INovaMeta } from "@/types";
import { createContext, use, useEffect, useState } from "react";

export interface IMetaContext {
    metas: IMeta[];
    criarMeta: (meta: INovaMeta) => Promise<void>;
    editarMeta: (id: string, meta: Partial<INovaMeta>) => Promise<void>;
    apagarMeta: (id: string) => Promise<void>;
}

const MetaContext = createContext<IMetaContext | null>(null);

export function MetaProvider( { children }: {children: React.ReactNode}) {
    const [metas, setMetas] = useState<IMeta[]>([])

    useEffect(
        () => {
            const carregarMetas = async () => {
                try {
                    const loadedMetas = await getMetas();
                    setMetas(loadedMetas);                
                    console.log('Metas carregadas pelo supabase.');
                } catch (error) {
                    console.error('Erro ao carregar as metas: ', error)
                }
            }

            carregarMetas();

        }, []);

    async function criarMeta(meta: INovaMeta) {
        const novaMeta = await addMeta(meta);

        setMetas((metasAtuais) => [...metasAtuais, novaMeta]);
    }

    async function editarMeta(id: string, meta: Partial<INovaMeta>) {
        const metaAtualizada = await updateMeta(id, meta);

        setMetas((atuais) => atuais.map((meta) => meta.id === id ? metaAtualizada : meta));
    }

    async function apagarMeta(id: string) {
        await deleteMeta(id);
        
        setMetas((atuais) => atuais.filter((meta) => meta.id !== id));
    }
    
    return (
        <MetaContext value={ { metas, criarMeta, editarMeta, apagarMeta } }>
            {children}
        </MetaContext>
    )
}

export function useMetaContext() {
    const context = use(MetaContext);
    if (!context) {
        throw new Error('useMetaContext precisa ser usado dentro de MetaProvider');
    }
    return context;
}