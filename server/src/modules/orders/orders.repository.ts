import { alias } from "drizzle-orm/pg-core";
import { bids, listings, orderItems, orders, products, users } from "../../db/schema";
import { AnyPgColumn } from "drizzle-orm/pg-core";
import { and, asc, count, desc, eq, gt, gte, inArray, isNull, lte, ne, or, SQL } from "drizzle-orm";
import { db, DbExecutor } from "../../config/database";
import { ListOrderFilters, OrderItemDto, OrderRecord, OrderStatus } from "../orders/orders.types";

const buyers = alias(users, "buyers");
const sellers = alias(users, "seller");

const orderColumns = {
  id: orders.id,
  status: orders.status,
  total: orders.total,
  buyerId: orders.buyerId,
  sellerId: orders.sellerId,
  listingId: orders.listingId,
  bidId: orders.bidId,
  createdAt: orders.createdAt,
  updatedAt: orders.updatedAt,
  buyer: { id: buyers.id, name: buyers.name },
  seller: { id: sellers.id, name: sellers.name },
};

/** A resting order that can take part in a trade. */
export interface MatchableOrder {
  id: string;
  productId: string;
  productName: string;
  userId: string;
  price: string;
  size: string;
}

export interface NewTrade {
  buyerId: string;
  sellerId: string;
  listingId: string;
  bidId: string;
  productId: string;
  size: string;
  price: string;
}

const notExpired = (column: AnyPgColumn) => or(isNull(column), gt(column, new Date()));

export class OrderRepository {
  constructor(private readonly executor: DbExecutor = db) { }

  private baseSelect() {
    return this.executor
      .select(orderColumns)
      .from(orders)
      .innerJoin(buyers, eq(buyers.id, orders.buyerId))
      .innerJoin(sellers, eq(sellers.id, orders.sellerId))
  }

  private async loadItems(orderIds: string[]): Promise<Map<string, OrderItemDto[]>> {
    const grouped = new Map<string, OrderItemDto[]>();
    if (orderIds.length === 0) return grouped;
    const rows = await this.executor
      .select({
        orderId: orderItems.orderId,
        id: orderItems.id,
        productId: orderItems.productId,
        size: orderItems.size,
        quantity: orderItems.quantity,
        price: orderItems.price,
        product: {
          id: products.id,
          name: products.name,
          slug: products.slug,
          imageUrl: products.imageUrl
        }
      })
      .from(orderItems)
      .innerJoin(products, eq(products.id, orderItems.productId))
      .where(inArray(orderItems.id, orderIds))
      .orderBy(asc(orderItems.id));
    for (const { orderId, ...item } of rows) {
      const list = grouped.get(orderId) ?? [];
      list.push(item);
      grouped.set(orderId, list);
    }
    return grouped;
  }
  
  async findById(id: string): Promise<OrderRecord | null> {
    const [row] = await this.baseSelect().where(eq(orders.id, id));
    if (!row) return null;
    const items = await this.loadItems([row.id]);
    return { ...row, items: items.get(row.id) ?? [] };
  }

  async list(filters: ListOrderFilters): Promise<{ items: OrderRecord[]; total: number }> {
    const conditions: SQL[] = [];
    if (filters.status) conditions.push(eq(orders.status, filters.status));
    if (filters.buyerId) conditions.push(eq(orders.buyerId, filters.buyerId));
    if (filters.sellerId) conditions.push(eq(orders.sellerId, filters.sellerId));
    if (filters.participantId) {
      const either = or(
        eq(orders.buyerId, filters.participantId),
        eq(orders.sellerId, filters.participantId),
      );
      if (either) conditions.push(either);
    }
    const where = conditions.length > 0 ? and(...conditions) : undefined;
    const orderBy = filters.order === "asc" ? asc(orders.createdAt) : desc(orders.createdAt);
    const [rows, totals] = await Promise.all([
      this.baseSelect()
        .where(where)
        .orderBy(orderBy, asc(orders.id))
        .limit(filters.limit)
        .offset((filters.page - 1) * filters.limit),
      this.executor.select({ total: count() }).from(orders).where(where)
    ]);
    const items = await this.loadItems(rows.map((row) => row.id));
    return {
      items: rows.map((row) => ({ ...row, items: items.get(row.id) ?? [] })),
      total: totals[0]?.total ?? 0
    }
  }

  async updateStatus(id: string, from: OrderStatus, to: OrderStatus): Promise<boolean> {
    const updated = await this.executor
      .update(orders)
      .set({ status: to, updatedAt: new Date() })
      .where(and(eq(orders.id, id), eq(orders.status, from)))
      .returning({ id: orders.id })
    return updated.length > 0;
  }


  async getActiveBid(id: string): Promise<MatchableOrder | null> {
    const [row] = await this.executor
      .select({
        id: bids.id,
        productId: bids.productId,
        productName: products.name,
        userId: bids.buyerId,
        price: bids.bidPrice,
        size: bids.size,
      })
      .from(bids)
      .innerJoin(products, eq(products.id, bids.productId))
      .where(and(eq(bids.id, id), eq(bids.status, "active"), notExpired(bids.expiresAt)));
    return row ?? null;
  }

  async getActiveListing(id: string): Promise<MatchableOrder | null> {
    const [row] = await this.executor
      .select({
        id: listings.id,
        productId: listings.productId,
        productName: products.name,
        userId: listings.sellerId,
        price: listings.askPrice,
        size: listings.size
      })
      .from(listings)
      .innerJoin(products, eq(products.id, listings.productId))
      .where(
        and(eq(listings.id, id), eq(listings.status, "active"), notExpired(listings.expiresAt))
    );
    return row ?? null;
  }
  
  async findBestListingForBid(bid: MatchableOrder): Promise<MatchableOrder | null> {
    const [row] = await this.executor
      .select({
        id: listings.id,
        productId: listings.productId,
        productName: products.name,
        userId: listings.sellerId,
        price: listings.askPrice,
        size: listings.size,
      })
      .from(listings)
      .innerJoin(products, eq(products.id, listings.productId))
      .where(
        and(
          eq(listings.productId, bid.productId),
          eq(listings.size, bid.size),
          eq(listings.status, 'active'),
          notExpired(listings.expiresAt),
          lte(listings.askPrice, bid.price),
          ne(listings.sellerId, bid.userId),
        ),
      )
      .orderBy(asc(listings.askPrice), asc(listings.createdAt), asc(listings.id))
      .limit(1);
    return row ?? null;
  }

  /** Highest live bid at or above the ask, oldest first among equals. Never the seller's own. */
  async findBestBidForListing(listing: MatchableOrder): Promise<MatchableOrder | null> {
    const [row] = await this.executor
      .select({
        id: bids.id,
        productId: bids.productId,
        productName: products.name,
        userId: bids.buyerId,
        price: bids.bidPrice,
        size: bids.size,
      })
      .from(bids)
      .innerJoin(products, eq(products.id, bids.productId))
      .where(
        and(
          eq(bids.productId, listing.productId),
          eq(bids.size, listing.size),
          eq(bids.status, 'active'),
          notExpired(bids.expiresAt),
          gte(bids.bidPrice, listing.price),
          ne(bids.buyerId, listing.userId),
        ),
      )
      .orderBy(desc(bids.bidPrice), asc(bids.createdAt), asc(bids.id))
      .limit(1);
    return row ?? null;
  }

  /**
   * Atomically takes a listing off the market. The UPDATE waits for any concurrent transaction
   * holding the row, then re-checks the status, so only one of two racing buyers can win it.
   */
  async claimListing(id: string): Promise<boolean> {
    const claimed = await this.executor
      .update(listings)
      .set({ status: 'sold', updatedAt: new Date() })
      .where(
        and(eq(listings.id, id), eq(listings.status, 'active'), notExpired(listings.expiresAt)),
      )
      .returning({ id: listings.id });
    return claimed.length > 0;
  }

  async claimBid(id: string): Promise<boolean> {
    const claimed = await this.executor
      .update(bids)
      .set({ status: 'matched', updatedAt: new Date() })
      .where(and(eq(bids.id, id), eq(bids.status, 'active'), notExpired(bids.expiresAt)))
      .returning({ id: bids.id });
    return claimed.length > 0;
  }

  async createTrade(trade: NewTrade): Promise<string> {
    const [order] = await this.executor
      .insert(orders)
      .values({
        buyerId: trade.buyerId,
        sellerId: trade.sellerId,
        listingId: trade.listingId,
        bidId: trade.bidId,
        total: trade.price,
      })
      .returning({ id: orders.id });
    if (!order) throw new Error('Failed to insert order');

    await this.executor.insert(orderItems).values({
      orderId: order.id,
      productId: trade.productId,
      quantity: 1,
      price: trade.price,
      size: trade.size,
    });
    return order.id;
  }
}

export const orderRepository = new OrderRepository();