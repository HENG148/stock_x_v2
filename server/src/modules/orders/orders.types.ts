import { ORDER_STATUSES } from "../../db/schema";

export type OrderStatus = (typeof ORDER_STATUSES)[number];
export type OrderViewerRole = "buyer" | "seller"

export interface OrderItemDto {
  id: string;
  productId: string;
  product: {
    id: string;
    name: string;
    slug: string;
    imageUrl: string | null;
  };
  size: string;
  quantity: number;
  price: string;
}

export interface PartyDto {
  id: string;
  name: string | null;
}

export interface OrderRecord {
  id: string;
  status: OrderStatus;
  total: string;
  buyerId: string;
  sellerId: string;
  listingId: string | null;
  bidId: string | null;
  buyer: PartyDto;
  seller: PartyDto;
  items: OrderItemDto[];
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderDto {
  id: string;
  status: OrderStatus;
  total: string;
  role: OrderViewerRole | null;
  items: OrderItemDto[];
  createdAt: Date;
  updatedAt: Date;
  /** Admin-only fields. Buyers and sellers never see who is on the other side. */
  buyer?: PartyDto;
  seller?: PartyDto;
  listingId?: string | null;
  bidId?: string | null;
}

export interface ListOrderFilters {
  page: number;
  limit: number;
  status?: OrderStatus;
  buyerId?: string;
  sellerId?: string;

  participantId?: string;
  order: "asc" | "desc";
}

export interface Viewer {
  id: string;
  role: "customer" | "admin";
}