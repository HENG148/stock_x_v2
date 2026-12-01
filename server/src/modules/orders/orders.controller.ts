import { AppError } from "../../shared/error/app-error";
import { Viewer } from "./orders.types";
import { Request, Response } from "express";
import { orderService, OrderService } from "../orders/orders.service";
import { ListAllOrderQuery, ListMyOrdersQuery, UpdateOrderStatusBody } from "../orders/orders.validation";
import { buildPaginationMeta, sendSuccess } from "../../utils/response";

function viewOf(req: Request): Viewer {
  if (!req.user) throw AppError.unauthenticated();
  return { id: req.user.id, role: req.user.role };
}

export class OrderController {
  constructor(private readonly service: OrderService = orderService) { }
  listMine = async (req: Request, res: Response): Promise<void> => {
    const query = req.validated?.query as ListMyOrdersQuery;
    const { items, total } = await this.service.listMine(viewOf(req), query);
    sendSuccess(res, items, 200, buildPaginationMeta(query.page, query.limit, total));
  }

  listAll = async (req: Request, res: Response): Promise<void> => {
    const query = req.validated?.query as ListAllOrderQuery;
    const { items, total } = await this.service.listAll(viewOf(req), query);
    sendSuccess(res, items, 200, buildPaginationMeta(query.page, query.limit, total));
  }

  getById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.validated?.params as { id: string };
    sendSuccess(res, await this.service.getForViewer(viewOf(req), id));
  }

  updateStatus = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.validated?.params as { id: string };
    const { status } = req.validated?.body as UpdateOrderStatusBody;
    sendSuccess(res, await this.service.updateStatus(viewOf(req), id, status));
  }
}

export const orderController = new OrderController();