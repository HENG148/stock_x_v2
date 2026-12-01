import { Transaction } from "../../config/database";
import { AppError } from "../../shared/error/app-error";
import { ListOrderFilters, OrderDto, OrderRecord, OrderStatus, Viewer } from "./orders.types";
import { runMatchingTransaction, TransactionRunner } from "./orders.matching";
import { allowedActors, OrderActor } from "./orders.status";
import { orderRepository, OrderRepository } from "./orders.repository";
import { notificationService, NotificationService } from "../notification/notification.service";

type RepositoryFactory = (executor: Transaction) => OrderRepository;

export class OrderService {
  constructor(
    private readonly repo: OrderRepository = orderRepository,
    private readonly noti: NotificationService = notificationService,
    private readonly runInTransaction: TransactionRunner = runMatchingTransaction,
    private readonly repositoryFor: RepositoryFactory = (tx) => new OrderRepository(tx)
  ) { }
  
  async listMine(
    viewer: Viewer,
    filters: Omit<ListOrderFilters, "participantId" | "buyerId" | " sellerId"> & {
      role?: "buying" | "selling";
    }
  ): Promise<{ items: OrderDto[]; total: number }> {
    const { role, ...rest } = filters;
    const scoped: ListOrderFilters = { ...rest };
    if (role === "buying") scoped.buyerId = viewer.id;
    else if (role === "selling") scoped.sellerId = viewer.id;
    else scoped.participantId = viewer.id;

    const { items, total } = await this.repo.list(scoped);
    return { items: items.map((record) => this.present(record, viewer)), total };
  }

  async listAll(
    viewer: Viewer,
    filters: ListOrderFilters,
  ): Promise<{ items: OrderDto[]; total: number }> {
    const { items, total } = await this.repo.list(filters);
    return { items: items.map((record) => this.present(record, viewer)), total };
  }

  async getForViewer(viewer: Viewer, id: string): Promise<OrderDto> {
    return this.present(await this.requireVisible(viewer, id), viewer);
  }

  async updateStatus(viewer: Viewer, id: string, to: OrderStatus): Promise<OrderDto> {
    const current = await this.requireVisible(viewer, id);
    const allowed = allowedActors(current.status, to);
    if (!allowed) {
      throw AppError.conflict(`An order that is ${current.status} cannot become ${to}`);
    }
    const actorRoles = this.actorRoles(viewer, current);
    if (!allowed.some((role) => actorRoles.has(role))) {
      throw AppError.forbidden("You are not allowed to make this change to the order");
    }

    await this.runInTransaction(async (tx) => {
      const moved = await this.repositoryFor(tx).updateStatus(id, current.status, to);
      if (!moved) throw AppError.conflict(" The order was changed by someone else, please reload");

      const productName = current.items[0]?.product.name ?? "Your order";
      const recipients = [current.buyerId, current.sellerId].filter(
        (userId) => userId !== viewer.id
      );
      await this.noti.withExecutor(tx).notifyMany(
        recipients.map((userId) => ({
          userId,
          type: "order_update" as const,
          title: `${productName}: order ${to}`,
          message: `The order status changed from ${current.status} to ${to}.`,
          link: `/orders/${id}`,
        }))
      )
    });
    return this.getForViewer(viewer, id);
  }

  /** A non-participant gets 404, never 403, so order ids cannot be probed. */
  private async requireVisible(viewer: Viewer, id: string): Promise<OrderRecord> {
    const record = await this.repo.findById(id);
    const isParticipant = record && (record.buyerId === viewer.id || record.sellerId === viewer.id);
    if (!record || (!isParticipant && viewer.role !== 'admin')) {
      throw AppError.notFound('Order not found');
    }
    return record;
  }

  private actorRoles(viewer: Viewer, record: OrderRecord): Set<OrderActor> {
    const roles = new Set<OrderActor>();
    if (viewer.role === 'admin') roles.add('admin');
    if (record.buyerId === viewer.id) roles.add('buyer');
    if (record.sellerId === viewer.id) roles.add('seller');
    return roles;
  }

  private present(record: OrderRecord, viewer: Viewer): OrderDto {
    const dto: OrderDto = {
      id: record.id,
      status: record.status,
      total: record.total,
      role:
        record.buyerId === viewer.id ? 'buyer' : record.sellerId === viewer.id ? 'seller' : null,
      items: record.items,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
    if (viewer.role === 'admin') {
      dto.buyer = record.buyer;
      dto.seller = record.seller;
      dto.listingId = record.listingId;
      dto.bidId = record.bidId;
    }
    return dto;
  }
}

export const orderService = new OrderService();