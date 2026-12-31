import Link from "next/link";
import { ReactNode } from "react";

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="underline underline-offset-2">
      {children}
    </Link>
  );
}

export const DESCRIPTIONS: Record<string, ReactNode[]> = {
  sneakers: [
    "Find your next pair, from running and basketball shoes to everyday lifestyle classics. Compare brands, filter down to what you like, and open any product to see its latest market details.",
    <>
      Start with a favorite such as <InlineLink href="/browse?brand=Nike">Nike</InlineLink>,{" "}
      <InlineLink href="/browse?brand=Jordan">Jordan</InlineLink> or{" "}
      <InlineLink href="/browse?brand=Adidas">Adidas</InlineLink>, or sort by price to fit your budget.
    </>,
  ],
  apparel: [
    "Our apparel collection introduces everything you need for your outfits from your favorite designers and brands. An inclusive collection that features pieces for men, women, and children, including everyday essentials, statement pieces, sportswear, and more. From classic tees and hoodies to premium activewear and outerwear, every item in the collection showcases a mix of style and quality.",
    "Tops is a main category of our apparel collection, with options for every occasion and setting. From lightweight pieces for warm days to cozy knits and hoodies built for colder weather, every piece promises style and comfort. Pair your favorite tops with equally versatile bottoms, from relaxed fits to tailored cuts, with options ranging from casual sweatpants and leggings to day-to-night pants and jeans, and more. With statement pices like the Homestead Heather Fear of God Essentials Classic Sweatshort and Beige Burberry Check Stretch Legging, you’ll have everything from casual essentials to elevated designer styles. The collection extends to outerwear, with jackets, coats, and vests making the list. Here’s where you’ll find everything from the timeless denim jacket to puffy The North Face jackets for the cold to statement jackets from brands like Supreme.",
    "Our extensive apparel collection caters to every moment and mood. You'll find pieces designed for comfort, confidence, and style in every setting, including sleek swimwear, relaxed loungewear, and thoughtfully crafted essentials. What we love about our apparel collection is how versatile it is. Streatwear is not the only style you will find with us. From casual and formal wear to sleepwear and activewear, you cannot miss brands like Fear Of God, Nike, and Stussy.",
    <>
      Looking for a particular label? Explore <InlineLink href="/browse?brand=Nike">Nike</InlineLink> and{" "}
      <InlineLink href="/browse?brand=Adidas">Adidas</InlineLink>, or see{" "}
      <InlineLink href="/brands">all brands</InlineLink>.
    </>,
  ],
  accessories: [
    "Finish the look with bags, hats and protective gear. Browse the collection, sort it your way, and open any product to learn more.",
    "A good bag or cap can tie an outfit together, so try pairing one with your favorite sneakers or streetwear.",
  ],
  electronics: [
    "Explore electronics listed on StockX. Sort and filter the collection, then open any product to see its details.",
  ],
};

export const DEFAULT_DESCRIPTION: ReactNode[] = [
  "Explore sneakers, apparel, accessories and electronics in one place. Filter by brand or category, sort the results, and open any product to see its details.",
];