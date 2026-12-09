'use client';

import { useAuth } from "@/app/_context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function AuthGuard({children}: {children: React.ReactNode}) {
    const { user, loading, openAuth } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            openAuth('login');
            router.replace('/');
        }
    }, [user, loading, router, openAuth]);

    return user ? children : <p className="text-center my-12">Carregando...</p>;
}