import { z } from "zod";

export const planoSchema = z
  .object({
    idade: z
      .number({ error: "Insira sua idade." })
      .int("Insira uma idade inteira.")
      .min(16, "Insira uma idade entre 16 e 100 anos.")
      .max(100, "Insira uma idade entre 16 e 100 anos."),
    patrimonio: z
      .number({ error: "Insira o seu patrimônio atual." })
      .min(0, "Insira um patrimônio igual ou maior que zero."),
    renda: z
      .number({ error: "Insira a renda mensal desejada." })
      .positive("Insira uma renda mensal positiva."),
    inflacao: z
      .number({ error: "Insira a inflação anual." })
      .min(0, "A inflação não pode ser negativa."),
    rendimento: z
      .number({ error: "Insira o rendimento anual." })
      .positive("O rendimento anual deve ser maior que zero.")
      .max(100, "Informe um rendimento de até 100% ao ano."),
    aporte: z
      .number({ error: "Insira o aporte mensal." })
      .min(0, "O aporte não pode ser negativo."),
  })
  .refine((plano) => !(plano.patrimonio === 0 && plano.aporte === 0), {
    message:
      "Como você está começando do zero, o aporte precisa ser maior que zero!",
    path: ["aporte"],
  });

export type PlanoFormValues = z.infer<typeof planoSchema>;