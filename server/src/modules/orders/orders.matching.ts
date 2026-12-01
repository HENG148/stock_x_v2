import { db, DbExecutor, Transaction } from "../../config/database";
import { logger } from "../../config/logger";
import { NewTrade, OrderRepository, MatchableOrder } from "./orders.repository";
import { notificationService, NotificationService } from "../notification/notification.service";

const MAX_CLAIMS_ATTEMPTS = 10;
const MAX_TRANSACTION_ATTEMPTS = 3;
const DEADLOCK_DETECTED = "40P01";
const SERIALIZATION_FAILURE = "40001";

export type TransactionRunner = <T>(work: (tx: Transaction) => Promise<T>) => Promise<T>;

function isRetryable(err: unknown): boolean {
  let current: unknown = err;
  for (let depth = 0; depth < 3 && current && typeof current === "object"; depth += 1){
    const code = (current as { code?: string }).code;
    if (code === DEADLOCK_DETECTED || code === SERIALIZATION_FAILURE) return true;
    current = (current as { cause?: unknown }).cause;
  }
  return false;
}

export const runMatchingTransaction: TransactionRunner = async (work) => {
  for (let attempt = 1; ; attempt += 1){
    try {
      return await db.transaction(work);
    } catch (err) {
      if (attempt >= MAX_TRANSACTION_ATTEMPTS || !isRetryable(err)) throw err;
      logger.warn({ attempt }, "Matching transaction aborted by the database, retrying");
    }
  }
}

export class MatchingService {
  constructor(private readonly notifi: NotificationService = notificationService) { }
  async matchBid(executor: DbExecutor, bidId: string): Promise<string | null> {
    const repo = new OrderRepository(executor);
    const bid = await repo.getActiveBid(bidId);
    if (!bid) return null;

    for (let attempt = 0; attempt < MAX_CLAIMS_ATTEMPTS; attempt += 1){
      const ask = await repo.findBestListingForBid(bid);
      if (!ask) return null;
      if (!(await repo.claimListing(ask.id))) continue;

      if (!(await repo.claimBid(bid.id))) {
        throw new Error(`Bid ${bid.id} stopped being active during matching`);
      }
      return this.execute(
        executor,
        repo,
        {
          buyerId: bid.userId,
          sellerId: ask.userId,
          listingId: ask.id,
          bidId: bid.id,
          productId: bid.productId,
          size: bid.size,
          price: ask.price
        },
        bid.productName
      )
    }
    return null;
  }

  async matchListing(executor: DbExecutor, listingId: string): Promise<string | null> {
    const repo = new OrderRepository(executor);
    const listing = await repo.getActiveListing(listingId);
    if (!listing) return null;

    for (let attempt = 0; attempt < MAX_CLAIMS_ATTEMPTS; attempt += 1){
      const bid = await repo.findBestBidForListing(listing);
      if (!bid) return null;
      if (!(await repo.claimBid(bid.id))) continue;
      if (!(await repo.claimListing(listing.id))) {
        throw new Error(`Listing ${listing.id} stopped being active during matching`);
      }
      return this.execute(
        executor,
        repo,
        {
          buyerId: bid.userId,
          sellerId: listing.userId,
          listingId: listing.id,
          bidId: bid.id,
          productId: listing.productId,
          size: listing.size,
          price: bid.price
        },
        listing.productName
      )
    }
    return null;
  }

  private async execute(
    executor: DbExecutor,
    repo: OrderRepository,
    trade: NewTrade,
    productName: string
  ): Promise<string> {
    const orderId = await repo.createTrade(trade)
    const link = `/orders/${orderId}`;
    const detail = `${productName}, size${trade.size}, ${trade.price}`;

    await this.notifi.withExecutor(executor).notifyMany([
      {
        userId: trade.sellerId,
        type: "new_order",
        title: `You sold ${productName}`,
        message: detail,
        link
      },
      {
        userId: trade.buyerId,
        type: "new_order",
        title: `You bought ${productName}`,
        link,
      }
    ]);
    return orderId;
  }
}

export const matchingService = new MatchingService();
export type { MatchableOrder };