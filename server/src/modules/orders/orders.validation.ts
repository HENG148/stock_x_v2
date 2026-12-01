import z from "zod";
import { paginationQuerySchema } from "../../shared/validators/common";
import { ORDER_STATUSES } from "../../db/schema";

const orderDirection = z.enum(['asc', 'desc']).default("desc");

export const listMyOrderQuerySchema = paginationQuerySchema.extend({
  role: z.enum(["buying", "selling"]).optional(),
  status: z.enum(ORDER_STATUSES).optional(),
  order: orderDirection,
})

export const listAllOrderQuerySchema = paginationQuerySchema.extend({
  status: z.enum(ORDER_STATUSES).optional(),
  buyerId: z.uuid().optional(),
  sellerId: z.uuid().optional(),
  order: orderDirection,
})

const TARGET_STATUS = ["paid", "shipped", "completed", "cancelled"] as const;

export const updateOrderStatusSchema = z.object({ status: z.enum(TARGET_STATUS) }).strict();

export type ListMyOrdersQuery = z.infer<typeof listMyOrderQuerySchema>;
export type ListAllOrderQuery = z.infer<typeof listAllOrderQuerySchema>;
export type UpdateOrderStatusBody = z.infer<typeof updateOrderStatusSchema>;