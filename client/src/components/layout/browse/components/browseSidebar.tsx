import { buildHref, UrlParams } from "@/src/utils/buildHref";
import { BRANDS, BrowseParams, SORT_OPTIONS } from "../../../../features/products/schemas";
import { Category } from "../../../../features/categories/services/category.service";
import Link from "next/link";

interface FilterOption {
  label: string;
  href: string;
  active: boolean;
  depth?: 0 | 1;
}

interface FilterGroup {
  title: string;
  options: FilterOption[];
}

interface BrowseSidebarProps {
  basePath: string;
  urlParams: UrlParams;
  params: BrowseParams;
  categories: Category[];
  category?: Category;
  hasFilters: boolean;
}

function buildGroups({ basePath, urlParams, params, categories, category }: Omit<BrowseSidebarProps, "hasFilters">): FilterGroup[]{
  const activeTopId = category?.parentId ?? category?.id;
  const categoryOption = (c: Category, depth: 0 | 1): FilterOption => ({
    label: c.name,
    href: buildHref(`/browse/${c.slug}`, urlParams),
    active: c.slug === category?.slug,
    depth
  });

  const categoryOptions: FilterOption[] = [
    { label: "All", href: buildHref("/browse", urlParams), active: !category },
    ...categories
      .filter((c) => !c.parentId)
      .flatMap((top) => [
        categoryOption(top, 0), ...(top.id === activeTopId ? categories.filter((c) => c.parentId === top.id).map((c) => categoryOption(c, 1)) : [])
      ])
  ];

  return [
    {
      title: "Sort by",
      options: SORT_OPTIONS.map((o) => ({
        label: o.label,
        href: buildHref(basePath, urlParams, { sort: o.value }),
        active: params.sort === o.value,
      })),
    },
    {
      title: "Brand",
      options: BRANDS.map((brand) => ({
        label: brand,
        href: buildHref(basePath, urlParams, { brand: params.brand === brand ? undefined : brand }),
        active: params.brand === brand,
      })),
    },
    ...(categories.length ? [{ title: "Category", options: categoryOptions }] : []),
  ]
}

export function BrowseSidebar({ hasFilters, ...props }: BrowseSidebarProps) {
  return (
    <aside className="hidden w-44 shrink-0 md:block">
      {hasFilters && (
        <Link
          href="/browse"
          className="mb-5 block text-xs font-semibold text-red-500 no-underline hover:text-red-700"
        >
          ✕ Clear all
        </Link>
      )}
      {buildGroups(props).map((group) => (
        <section key={group.title} className="mb-6">
          <h2 className="mb-2 text-[11px] font-bold uppercase tracking-widest text-gray-400">
            {group.title}
          </h2>
          <div className="flex flex-col gap-0.5">
            {group.options.map(({ label, href, active, depth }) => (
              <Link
                key={href}
                href={href}
                aria-current={active ? "true" : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-[13px] no-underline transition-colors ${
                  depth ? "ml-3" : ""
                } ${active ? "bg-gray-900 font-semibold text-white" : "text-gray-600 hover:bg-gray-100"}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </aside>
  );
}
