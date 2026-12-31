interface FooterLink {
  label: string;
  brand?: string;
  search?: string;
}

interface FooterColumn {
  title: string;
  brand?: string;
  path?: string;
  links: FooterLink[];
}

export const FOOTER_COLS: FooterColumn[] = [
  {
    title: "Air Jordan",
    brand: "Jordan",
    links: [
      { label: "Air Jordan 1", search: "Jordan 1" },
      { label: "Air Jordan 3", search: "Jordan 3" },
      { label: "Air Jordan 4", search: "Jordan 4" },
      { label: "Air Jordan 5", search: "Jordan 5" },
      { label: "Air Jordan 11", search: "Jordan 11" },
      { label: "Air Jordan 12", search: "Jordan 12" },
    ],
  },
  {
    title: "Adidas",
    brand: "Adidas",
    links: [
      { label: "Adidas Yeezy", brand: "Yeezy" },
      { label: "Yeezy Slides", brand: "Yeezy", search: "Slides" },
      { label: "Yeezy Foam RNR", brand: "Yeezy", search: "Foam RNR" },
      { label: "Yeezy Boost 350", brand: "Yeezy", search: "350" },
      { label: "Yeezy 700", brand: "Yeezy", search: "700" },
      { label: "Campus 00s", search: "Campus 00" },
    ],
  },
  {
    title: "New Balance",
    brand: "New Balance",
    links: [
      { label: "New Balance 2002R", search: "2002R" },
      { label: "New Balance 1906R", search: "1906R" },
      { label: "New Balance 530", search: "530" },
      { label: "New Balance 550", search: "550" },
      { label: "New Balance 9060", search: "9060" },
      { label: "New Balance 990 V1", search: "990" },
    ],
  },
  {
    title: "Nike",
    brand: "Nike",
    links: [
      { label: "Air Force 1", search: "Air Force 1" },
      { label: "Air Max", search: "Air Max" },
      { label: "Nike Dunk", search: "Dunk" },
      { label: "Nike Ja", search: "Ja" },
      { label: "Nike Kobe", search: "Kobe" },
      { label: "Nike Vomero 5", search: "Vomero" },
    ],
  },
  {
    title: "ASICS",
    brand: "Asics",
    links: [
      { label: "Asics Gel 1130", search: "1130" },
      { label: "Asics Kayano 14", search: "Kayano" },
      { label: "Asics Gel-NYC", search: "NYC" },
    ],
  },
  {
    title: "Fear of God",
    path: "/browse/apparel",
    links: [
      { label: "Essentials Hoodies", search: "Essentials Hoodies" },
      { label: "Essentials Sweatpants", search: "Essentials Sweatpants" },
      { label: "Essentials T-Shirts", search: "Essentials T-Shirts" },
      { label: "Essentials Pants", search: "Essentials Pants" },
    ],
  },
  {
    title: "Apparel",
    path: "/browse/apparel",
    links: [
      { label: "Denim Tears", search: "Denim Tears" },
      { label: "BAPE", search: "BAPE" },
      { label: "Nike Apparel", brand: "Nike" },
      { label: "Supreme", brand: "Supreme" },
      { label: "Travis Scott", search: "Travis Scott" },
      { label: "Yeezy", brand: "Yeezy" },
    ],
  },
  {
    title: "Accessories",
    path: "/browse/accessories",
    links: [
      { label: "Swatch X Omega", search: "Swatch" },
      { label: "Stanley", search: "Stanley" },
      { label: "Designer Sunglasses", search: "Sunglasses" },
      { label: "Louis Vuitton Accessories", search: "Louis Vuitton" },
      { label: "Gucci Accessories", search: "Gucci" },
      { label: "Supreme Accessories", brand: "Supreme" },
    ],
  },
];

export function footerHref(column: FooterColumn, link: FooterLink): string {
  const params = new URLSearchParams();
  const brand = link.brand ?? column.brand;
  if (brand) params.set("brand", brand);
  if (link.search) params.set("q", link.search);
  const query = params.toString();
  return `${column.path ?? "/browse"}${query ? `?${query}` : ""}`;
}