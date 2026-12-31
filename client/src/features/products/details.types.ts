export interface MarketData {
  lowestAsk: string | null;
  highestBid: string | null;
  lastSalePrice: string | null;
}

export interface ProductDetailData {
  id: string;
  categoryId: string | null;
  category: { id: string; name: string; slug: string } | null;
  name: string;
  subtitle?: string | null;
  brand: string | null;
  sku: string | null;
  slug: string;
  description: string | null;
  retailPrice: string;
  imageUrl: string | null;
  isFeatured: boolean;
  featuredUntil: string | null;
  section: string;
  createdAt: string;
  updatedAt: string;
  market: MarketData;
}