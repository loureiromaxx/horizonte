import type { Passo } from "@/lib/onboarding";

interface OnboardingStepperProps {
  passos: readonly Passo[];
  passoAtual: number;
}

export default function OnboardingStepper({ passos, passoAtual }: OnboardingStepperProps) {
  return (
    <ol className="flex list-none flex-col gap-1.5" aria-label="Etapas do cadastro">
      {passos.map((passo, index) => {
        const isAtual = index === passoAtual;
        const isConcluido = index < passoAtual;

        return (
          <li
            key={passo.id}
            aria-current={isAtual ? "step" : undefined}
            className={`flex items-center gap-3.5 py-3.5 ${
              isAtual ? "font-bold text-ink" : isConcluido ? "font-bold text-sea" : "text-mut"
            }`}
          >
            <span
              className={`flex h-[30px] w-[30px] items-center justify-center rounded-full border-[1.5px] text-sm ${
                isAtual
                  ? "border-sea-dark bg-sea-dark text-white"
                  : isConcluido
                    ? "border-sea bg-seas text-sea"
                    : "border-line bg-white text-mut"
              }`}
            >
              {isConcluido ? "✓" : index + 1}
            </span>
            <span>{passo.rotulo}</span>
          </li>
        );
      })}
    </ol>
  );
}
