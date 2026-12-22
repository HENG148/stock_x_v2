export interface AdminOverview {
  revenue: {
    amount: string;
    periodStart: string;
    periodEnd: string
  };
  orders: number;
  products: number;
  customers: number;
}