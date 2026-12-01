import { OrderStatus } from "./orders.types";

export type OrderActor = "buyer" | "seller" | "admin"

const TRANSITIONS: Record<OrderStatus, Partial<Record<OrderStatus, readonly OrderActor[]>>> = {
  pending: { paid: ['admin'], cancelled: ['buyer', 'seller', 'admin'] },
  paid: { shipped: ['seller', 'admin'], cancelled: ['admin'] },
  shipped: { completed: ['buyer', 'admin'] },
  completed: {},
  cancelled: {},
};

export function allowedActors(from: OrderStatus, to: OrderStatus): readonly OrderActor[] | null {
  return TRANSITIONS[from][to] ?? null;
}

export function nextStatuses(from: OrderStatus): OrderStatus[]{
  return Object.keys(TRANSITIONS[from]) as OrderStatus[];
}