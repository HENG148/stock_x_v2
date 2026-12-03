export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin";
}

export type NotificationType =
  | "new_order"
  | "order_update"
  | "new_bid"
  | "new_product"
  | "discount";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  readAt: string | null;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  children?: Category[];
}