"use client";

import { useState } from "react";
import { useAuth } from "../../app/_context/AuthContext";

export default function RecoveryForm() {
  const { openAuth } = useAuth();

  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");

    if (!email.trim()) {
      setErro("Informe seu e-mail.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    setErro(
      "E-mail validado! O envio do link será implementado com o Supabase.",
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <p className="text-sm text-mut">
        Informe o e-mail associado à sua conta. Você poderá receber um link para
        redefinir sua senha quando a integração estiver pronta.
      </p>

      <div>
        <label
          htmlFor="recovery-email"
          className="mb-1 block text-sm font-semibold"
        >
          E-mail
        </label>
        <input
          id="recovery-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-sea"
        />
      </div>

      {erro && (
        <p role="status" className="text-sm text-sea-dark">
          {erro}
        </p>
      )}

      <button
        type="submit"
        className="mt-2 w-full rounded-full bg-sea-dark px-5 py-3 font-bold text-white transition-colors hover:bg-sea"
      >
        Enviar link de recuperação
      </button>

      <p className="text-center text-sm text-mut">
        Lembrou sua senha?{" "}
        <button
          type="button"
          onClick={() => openAuth("login")}
          className="font-bold text-sea-dark hover:underline"
        >
          Voltar para o login
        </button>
      </p>
    </form>
  );
}
