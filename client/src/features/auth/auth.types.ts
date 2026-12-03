import z from "zod";
import { loginSchema } from "./schemas";

export interface SessionUser {
  id: string;
  name: string;
  emai: string;
  role: "customer" | "admin";
}

export type LoginInput = z.infer<typeof loginSchema>;