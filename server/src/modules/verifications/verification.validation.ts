import z from "zod";

export const emailSchema = z.string().trim().toLowerCase().email().max(255);
export const sendCodeSchema = z.object({ email: emailSchema });

export const verifyCodeSchema = z.object({
  email: emailSchema,
  code: z.string().trim().regex(/^\d{6}$/, "Code must be 6 digits"),
})

export type SendCodeBody = z.infer<typeof sendCodeSchema>;
export type VerifyCodeBody = z.infer<typeof verifyCodeSchema>;