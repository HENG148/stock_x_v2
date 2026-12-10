export const SECTION_VALUES = ["all", "recommended", "trending", "new_arrivals"] as const;

export type ProductSection = (typeof SECTION_VALUES)[number];

export const SECTION_INFO: Record<ProductSection, { label: string; description: string }> = {
  all: { label: "All products", description: "Browse only, no promotion" },
  recommended: { label: "Recommended for you", description: "Shows in the Recommended section" },
  trending: { label: "Trending now", description: "Shows in the Trending section" },
  new_arrivals: { label: "New arrivals", description: "Shows in the New Arrivals section" },
};

export const BRANDS = [
  "Nike", "Adidas", "Puma", "New Balance", "Converse", "Vans", "Reebok", "Jordan",
  "Yeezy", "Asics", "Under Armour", "Balenciaga", "Off-White", "Supreme",
] as const;

export const PAGE_SIZE = 20;