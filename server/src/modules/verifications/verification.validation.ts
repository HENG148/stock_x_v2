import z from "zod";

export const emailSchema = z.string().trim().toLowerCase().email().max(255);
export const sendCodeBodySchema = z.object({ email: emailSchema });

export const verifyCodeBodySchema = z.object({
  email: emailSchema,
  code: z.string().trim().regex(/^\d{6}$/, "Code must be 6 digits")
})