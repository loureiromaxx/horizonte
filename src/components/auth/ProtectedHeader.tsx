"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/_context/AuthContext";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/simulador", label: "Simulador" },
  { href: "/metas", label: "Metas" },
];

export function ProtectedHeader() {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const [erroLogout, setErroLogout] = useState<string | null>(null);
  const [saindo, setSaindo] = useState(false);

  if (pathname === "/onboarding") return null;

  const nomeUsuario = profile?.nome.trim() || "Usuário";
  const inicialUsuario = nomeUsuario.charAt(0).toLocaleUpperCase("pt-BR") || "U";

  async function handleSair() {
    setErroLogout(null);
    setSaindo(true);

    try {
      await signOut();
    } catch (error) {
      console.error("Erro ao encerrar a sessão.", error);
      setErroLogout("Não foi possível sair. Tente novamente.");
      setSaindo(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-white px-4 py-3 sm:px-6 lg:flex-nowrap lg:gap-12 lg:px-14 lg:py-0">
      <Link href="/" className="inline-flex min-w-0 items-center gap-2.5 no-underline">
        <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
          <circle cx="14" cy="14" r="14" fill="#133F55" />
          <path d="M5 17.5h18" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
          <path d="M8.5 17.5a5.5 5.5 0 0 1 11 0" fill="#F0A33B" />
        </svg>
        <span className="font-display text-[22px] font-bold tracking-tight">Horizonte</span>
      </Link>

      <nav className="order-last flex basis-full justify-between gap-1.5 lg:order-none lg:flex-1 lg:justify-center lg:gap-8">
        {links.map(({ href, label }) => {
          const ativo = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              aria-current={ativo ? "page" : undefined}
              className={`${ativo ? "border-sun font-bold text-ink" : "border-transparent text-mut hover:text-ink"} border-b-[3px] px-2 py-2 text-sm sm:px-3.5 sm:text-base lg:pb-5 lg:pt-6`}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex shrink-0 items-center gap-3 text-sm sm:text-base">
        {erroLogout && (
          <span role="alert" className="text-xs text-red-700">
            {erroLogout}
          </span>
        )}
        <span className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-sea text-sm font-bold text-white">
          {inicialUsuario}
        </span>
        <span>{nomeUsuario}</span>
        <button
          type="button"
          onClick={handleSair}
          disabled={saindo}
          className="text-sm font-bold text-sea underline underline-offset-2 ml-3"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
