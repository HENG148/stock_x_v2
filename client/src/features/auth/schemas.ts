import z from "zod";

export const PASSWORD_MIN_LENGTH = 8;
export const CODE_LENGTH = 6;

const name = z.string().trim().min(1, "Name is required").max(100, "Name is too long");
const email = z.string().trim().min(1, "Email is required").email("Enter a valid email address");
const password = z.string().min(PASSWORD_MIN_LENGTH, "Password must be at least 6 characters").max(128, "Password is too long");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Password is required"),
});

export const infoStepSchema = z.object({ name, email });
export const codeStepSchema = z.object({
  code: z.string().trim().regex(new RegExp(`^\\d{${CODE_LENGTH}}$`), "Enter the 6 digit code"),
});

export const passwordStepSchema = z.object({ password, confirmPassword: z.string().min(1, "Confirm your password") }).refine((v) => v.password === v.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});