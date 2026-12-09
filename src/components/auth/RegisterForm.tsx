"use client";

import { useState } from "react";
import { useAuth } from "@/app/_context/AuthContext";
import { supabase } from "@/services/supabase";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
  const { openAuth, closeAuth } = useAuth();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [erro, setErro] = useState("");
  const [submitting, setSubmitting] = useState<boolean>(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");

    if (!nome.trim() || !email.trim() || !senha || !confirmarSenha) {
      setErro("Preencha todos os campos.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }

    if (senha.length < 8) {
      setErro("A senha deve ter pelo menos 8 caracteres.");
      return;
    }

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      return;
    }

    setSubmitting(true);

    try {
      const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: senha,
      options: {
        data: {
          nome: nome.trim()
        }
      }
    });

    if (error) {
      setErro('Não foi possível criar a conta. Verifique os dados e tente novamente.');
      return;
    }

    if (!data.session) {
      setErro("Conta criada. Confirme seu e-mail antes de continuar.");
      return;
    }

    router.replace('/onboarding');
    closeAuth();
    
    } catch (e) {
      console.error('Erro ao se cadastrar:', e);
      setErro("Ocorreu um erro inesperado ao cadastrar a conta.");
    } finally {
      setSubmitting(false);
    }
  }


  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div>
        <label
          htmlFor="register-nome"
          className="mb-1 block text-sm font-semibold"
        >
          Nome completo
        </label>
        <input
          id="register-nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Seu nome"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-sea"
        />
      </div>

      <div>
        <label
          htmlFor="register-email"
          className="mb-1 block text-sm font-semibold"
        >
          E-mail
        </label>
        <input
          id="register-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-sea"
        />
      </div>

      <div>
        <label
          htmlFor="register-senha"
          className="mb-1 block text-sm font-semibold"
        >
          Senha
        </label>
        <input
          id="register-senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="Mínimo de 8 caracteres"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 outline-none focus:border-sea"
        />
      </div>

      <div>
        <label
          htmlFor="register-confirmar"
          className="mb-1 block text-sm font-semibold"
        >
          Confirmar senha
        </label>
        <input
          id="register-confirmar"
          type="password"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          placeholder="Digite a senha novamente"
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
        disabled={submitting}
        className="mt-2 w-full rounded-full bg-sea-dark px-5 py-3 font-bold text-white transition-colors hover:bg-sea"
      >
        {submitting ? 'Criando conta...' : 'Criar conta'}
      </button>

      <p className="text-center text-sm text-mut">
        Já tem uma conta?{" "}
        <button
          type="button"
          onClick={() => openAuth("login")}
          className="font-bold text-sea-dark hover:underline"
        >
          Entrar
        </button>
      </p>
    </form>
  );
}
