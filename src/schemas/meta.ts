import { z } from "zod";

const FORMATO_MES = /^\d{4}-(0[1-9]|1[0-2])$/;

function mesAtual(): string {
  const hoje = new Date();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  return `${hoje.getFullYear()}-${mes}`;
}

export const metaSchema = z
  .object({
    nome: z.string().trim().min(1, "Informe o nome da meta."),
    valorMeta: z
      .number({ error: "Informe um valor maior que zero." })
      .positive("Informe um valor maior que zero."),
    valorAtual: z
      .number({ error: "Informe um valor válido, igual ou maior que zero." })
      .min(0, "Informe um valor válido, igual ou maior que zero."),
    dataDesejada: z.string().superRefine((valor, ctx) => {
      if (valor === "") {
        ctx.addIssue({ code: "custom", message: "Escolha a data desejada." });
      } else if (!FORMATO_MES.test(valor)) {
        ctx.addIssue({ code: "custom", message: "Informe uma data válida." });
      } else if (valor < mesAtual()) {
        ctx.addIssue({
          code: "custom",
          message: "Escolha o mês atual ou um mês futuro.",
        });
      }
    }),
  })
  .refine((meta) => meta.valorAtual <= meta.valorMeta, {
    message: "Não pode ser maior que o valor da meta.",
    path: ["valorAtual"],
  });

export type MetaFormValues = z.infer<typeof metaSchema>;