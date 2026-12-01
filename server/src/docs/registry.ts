import { extendZodWithOpenApi, OpenAPIRegistry } from "@asteasolutions/zod-to-openapi";
import z from "zod";
import { env } from "../config/env";
 
// Must run before any schema calls `.openapi(...)` or is registered.
extendZodWithOpenApi(z);

export const registry = new OpenAPIRegistry();

registry.registerComponent("securitySchemes", "cookiesAuth", {
  type: "apiKey",
  in: "cookie",
  name: env.SESSION_COOKIE_NAME,
  description: "Session cookie set by POST /auth/login or /auth/register. In Swagger UI, log in with those endpoint first; the browser keeps the cookie for the other calls."
});