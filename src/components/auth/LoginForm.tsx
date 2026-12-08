
"use client";

import { useState } from "react";
import { useAuth } from "./AuthProvider";

export default function LoginForm() {
  const { openAuth } = useAuth();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");

    if (!email.trim() || !senha) {
      setErro("Preencha todos os campos.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    setErro("Validações concluídas! A integração com o Supabase será feita posteriormente.");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div>
        <label htmlFor="login-email" className="mb-1 block text-sm font-semibold">
          E-mail
        </label>
        <input
          id="login-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-sea"
        />
      </div>

      <div>
        <label htmlFor="login-senha" className="mb-1 block text-sm font-semibold">
          Senha
        </label>
        <input
          id="login-senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Sua senha"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-sea"
        />
      </div>

      <div className="text-right">
        <button
          type="button"
          onClick={() => openAuth("recovery")}
          className="text-sm font-semibold text-sea-dark hover:underline"
        >
          Esqueci minha senha
        </button>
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
        Entrar
      </button>

      <p className="text-center text-sm text-mut">
        Ainda não tem uma conta?{" "}
        <button
          type="button"
          onClick={() => openAuth("register")}
          className="font-bold text-sea-dark hover:underline"
        >
          Criar conta
        </button>
      </p>
    </form>
  );
}
