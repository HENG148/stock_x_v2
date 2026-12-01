import z from "zod";
import { registry } from "./registry";
import { RouteConfig } from "@asteasolutions/zod-to-openapi";

export const ErrorResponseSchema = registry.register(
  "ErrorResponse", 
  z.strictObject({
    success: z.literal(false),
    error: z.strictObject({
      code: z.string().openapi({ example: "VALIDATION_ERROR" }),
      message: z.string(),
      details: z.array(
        z.strictObject({
          path: z.string().openapi({ example: "body.email" }),
          message: z.string(),
        })
      )
      .optional()
    })
  })
)

export const PaginationMetaSchema = registry.register("PaginationMeta", 
  z.strictObject({
    page: z.number().int(),
    limit: z.number().int(),
    total: z.number().int(),
    totalPages: z.number().int(),
  })
)

export const envelope = <T extends z.ZodType>(data: T) => z.strictObject({ success: z.literal(true), data });
export const paginated = <T extends z.ZodType>(item: T) => z.strictObject({
  success: z.literal(true),
  data: z.array(item),
  meta: PaginationMetaSchema
});

export const MoneySchema = z.string().regex(/^\d+\.\d{2}$/).openapi({ example: "150.00" });
export const IsoDate = z.iso.datetime();

type Access = "public" | "user" | "admin";
type ErrorStatus = 400 | 401 | 403 | 404 | 409 | 429;

const ERROR_TEXT: Record<ErrorStatus, string> = {
  400: "Validation failed",
  401: "Not logged in, or the session is invalid or expired",
  403: "Logged in but not allowed to do this",
  404: "Not found",
  409: "Conflicts with the current state",
  429: "Too many requests"
};

interface RouteDoc {
  method: "get" | "post" | "patch" | "delete";
  path: string;
  tag: string;
  summary: string;
  description?: string;
  access: Access;
  params?: z.ZodObject;
  query?: z.ZodObject;
  body?: z.ZodType;
  success: {
    status: 200 | 201 | 204;
    schema?: z.ZodType;
    description: string
  };
  alsoSuccess?: {
    status: 200 | 201;
    description: string;
  }[];
  errors?: ErrorStatus[];
}

export function defineRoute(doc: RouteDoc): void{
  const errors = new Set<ErrorStatus>(doc.errors ?? []);
  if (doc.access !== "public") errors.add(401);
  if (doc.access === "admin") errors.add(403);
  if (doc.params || doc.query || doc.body) errors.add(400);

  const responses: RouteConfig["responses"] = {
    [doc.success.status]: doc.success.schema ? {
      description: doc.success.description,
      content: {
        "application/json": {
          schema: doc.success.schema
        }
      }
    }
      : {
        description: doc.success.description
      }
  };

  for (const extra of doc.alsoSuccess ?? []) {
    responses[extra.status] = {
      description: extra.description,
      content: {
        "application/json": {
          schema: doc.success.schema ?? ErrorResponseSchema
        }
      }
    }
  }

  for (const status of [...errors].sort()) {
    responses[status] = {
      description: ERROR_TEXT[status],
      content: {
        "application/json": {
        schema: ErrorResponseSchema
      }}
    }
  }

  registry.registerPath({
    method: doc.method,
    path: doc.path,
    tags: [doc.tag],
    summary: doc.summary,
    description: doc.description,
    security: doc.access === "public" ? [] : [{ cookieAuth: [] }],
    request: {
      params: doc.params,
      query: doc.query,
      body: doc.body
        ? {
          required: true, content: {
        "application/json" : {schema: doc.body}
          }
        }
        : undefined
    },
    responses
  })
}