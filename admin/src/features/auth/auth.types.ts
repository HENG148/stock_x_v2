import z from "zod";
import { loginSchema } from "./schemas";

export type LoginInput = z.infer<typeof loginSchema>

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: string;
}