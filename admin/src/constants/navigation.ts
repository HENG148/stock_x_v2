interface LinkType {
  href: string;
  label: string;
}

export const LINKS: LinkType[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/products", label: "Products" },
  { href: "/orders", label: "Orders" },
  { href: "/analytics", label: "Analytic" },
  { href: "/setting", label: "Setting" },
]