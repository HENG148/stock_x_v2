import { Category } from "@/src/types/api";
import CategoryBarLinks, { BarLink } from "./categoryLink";
import { NAV_LINKS } from "@/src/types/types";

async function getTopCategories(): Promise<Category[]> {
  const url = `${process.env.API_URL}/api/v1/categories`
  try {
    const res = await fetch(url,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) {
      if (process.env.NODE_ENV !== "production") {
        console.error(`[CategoryBar] ${url} responded ${res.status}`);
      }
      return [];
    }
    const body = (await res.json()) as | Category[] | { items?: Category[]; data?: Category[] };
    const list = Array.isArray(body) ? body : (body.items ?? body.data ?? []);
    return list.filter((c) => !c.parentId);
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.error(`[CategoryBar] could not load ${url}`, err);
    }
    return [];
  }
}

export default async function CategoryBar() {
  const categories = await getTopCategories();
  const categoryLink: BarLink[] = categories.map((c) => ({
    href: `/categories/${c.slug}`,
    label: c.name,
  }));

  // const accentLinks: BarLink[] = NAV_LINKS.filter((l) => l.accent).map((l) => ({
  //   href: l.href,
  //   label: l.label,
  //   accent: true
  // }));
  const accentLinks: BarLink[] = NAV_LINKS.map((l) => ({
    href: l.href,
    label: l.label,
    accent: l.accent
  }))
  return <CategoryBarLinks links={[...categoryLink, ...accentLinks]} />
}