import { OpenApiGeneratorV31 } from "@asteasolutions/zod-to-openapi";
import { registry } from "../docs/registry";
import { Router } from "express";
import helmet from "helmet";
import swaggerUi from 'swagger-ui-express'

export type OpenApiDocument = ReturnType<OpenApiGeneratorV31["generateDocument"]>;
let cached: OpenApiDocument | undefined;

export function buildOpenApiDocument(): OpenApiDocument {
  cached ??= new OpenApiGeneratorV31(registry.definitions).generateDocument({
    openapi: "3.1.0",
    info: { title: "Stock X API", version: "1.0.0" },
    servers: [{ url: "/api/v1"}]
  })
  return cached;
}

export function createDocsRouter(): Router {
  const router = Router();
  router.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: true,
        directives: { "upgrade-insecure-request": null }
      }
    })
  );
  router.get("/openapi.json", (_req, res) => {
    res.json(buildOpenApiDocument());
  })
  router.use("/",
    swaggerUi.serve,
    swaggerUi.setup(buildOpenApiDocument(), {
      customSiteTitle: "Stock X API docs"
    })
  )
  return router;
}