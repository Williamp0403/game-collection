import z from "zod";

export const SchemaGame = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: "Campo requerido" })
    .min(3, { message: "Minimo 3 caracteres" })
    .max(50, { message: "Maximo 50 caracteres" }),
  platform: z
    .string()
    .trim()
    .min(1, { message: "Campo requerido" })
    .min(2, { message: "Minimo 2 caracteres" })
    .max(30, { message: "Maximo 30 caracteres" }),
});

export const SchemaReview = z.object({
  rating: z
    .number()
    .min(0, { message: "La calificación mínima es 0" })
    .max(5, { message: "La calificación máxima es 5" }),
  text: z.string().trim().min(1, { message: "Campo requerido" }),
});
