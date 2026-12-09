
"use client";

import { useAuth } from "../../app/_context/AuthContext";
import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";

export default function AuthModal() {
  const { authMode, closeAuth } = useAuth();

  if (!authMode || authMode === "recovery") {
    return null;
  }

  const titles = {
    login: "Entrar",
    register: "Crie sua conta",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/50 p-4"
      onClick={closeAuth}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="relative my-auto w-full max-w-md rounded-3xl bg-paper-dark p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuth}
          aria-label="Fechar modal"
          className="absolute right-5 top-5 text-2xl text-mut transition-colors hover:text-ink"
        >
          &times;
        </button>

        <h2
          id="auth-modal-title"
          className="mb-6 font-display text-2xl font-bold text-ink"
        >
          {titles[authMode]}
        </h2>

        {authMode === "register" && <RegisterForm />}

        {authMode === "login" && <LoginForm />}
      </div>
    </div>
  );
}
