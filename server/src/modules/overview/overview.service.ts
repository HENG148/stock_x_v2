import { overviewRepo, OverviewRepo } from "./overview.repo";

export interface AdminOverview {
  revenue: {
    amount: string;
    periodStart: string;
    periodEnd: string;
  };
  orders: number;
  products: number;
  customers: number;
}

export class OverviewService {
  constructor(private readonly repo: OverviewRepo = overviewRepo) { }
  
  async get(): Promise<AdminOverview> {
    const totals = await this.repo.totals();
    return {
      revenue: {
        amount: totals.revence,
        periodStart: new Date(totals.periodStart).toISOString(),
        periodEnd: new Date(totals.periodEnd).toISOString(),
      },
      orders: totals.orders,
      products: totals.products,
      customers: totals.customers
    }
  }
}

export const overviewService = new OverviewService();