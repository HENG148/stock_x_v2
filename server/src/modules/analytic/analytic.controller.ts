import { Request, Response } from "express";
import { buildPaginationMeta, sendSuccess } from "../../utils/response";
import { analyticsService, AnalyticsService } from "./analytic.service";
import type {
  BreakdownQuery,
  RevenueQuery,
  SalesQuery,
  TopProductsQuery,
} from "./analytic.validation";

export class AnalyticsController {
  constructor(private readonly service: AnalyticsService = analyticsService) {}

  sales = async (req: Request, res: Response): Promise<void> => {
    sendSuccess(res, await this.service.sales(req.validated?.query as SalesQuery));
  };

  revenue = async (req: Request, res: Response): Promise<void> => {
    sendSuccess(res, await this.service.revenue(req.validated?.query as RevenueQuery));
  };

  brands = async (req: Request, res: Response): Promise<void> => {
    sendSuccess(res, await this.service.brands(req.validated?.query as BreakdownQuery));
  };

  categories = async (req: Request, res: Response): Promise<void> => {
    sendSuccess(res, await this.service.categories(req.validated?.query as BreakdownQuery));
  };

  topProducts = async (req: Request, res: Response): Promise<void> => {
    const query = req.validated?.query as TopProductsQuery;
    const { items, total } = await this.service.topProducts(query);
    sendSuccess(res, items, 200, buildPaginationMeta(query.page, query.limit, total));
  };

  payments = (_req: Request, res: Response): void => {
    sendSuccess(res, this.service.payments());
  };

  profit = (_req: Request, res: Response): void => {
    sendSuccess(res, this.service.profit());
  };
}

export const analyticsController = new AnalyticsController();