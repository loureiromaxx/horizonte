"use client";

import Link from "next/link";

export default function Navbar() {

    function handleClickNavbar(e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) {
        e.preventDefault();
        document.querySelector(`#${href}`)?.scrollIntoView({behavior: 'smooth'});
    }

  return (
    <>
      <nav className="hidden justify-center gap-8 text-base md:flex" aria-label="Seções">
        <Link 
        href="#como-funciona" 
        className="transition-colors hover:text-sea"
        onClick={(e) => handleClickNavbar(e, 'como-funciona')}
        >
            Como funciona
        </Link>
        <Link 
        href="#recursos" 
        className="transition-colors hover:text-sea"
        onClick={(e) => handleClickNavbar(e, 'recursos')}
        >
            Recursos
        </Link>
      </nav>

      <div className="hidden items-center justify-self-end gap-4 md:flex">
            <button type="button" className="font-semibold transition-colors hover:text-sea">
                Entrar
            </button>

            <button type="button" className="inline-flex items-center justify-center rounded-4xl border-[1.5px] border-sea-dark bg-sea-dark px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-sea hover:bg-sea">
                Criar conta
            </button>
      </div>
    </>
  );
}