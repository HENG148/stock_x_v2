import { BannerCarousel } from "@/src/components/carousel";
import { Banner } from "@/src/components/banner-slide";
import Recommend from "@/src/components/section/recommendSection";
import Trending from "@/src/components/section/trendingSection";
import { PopularBrands } from "@/src/components/section/popularBrand";
import NewArrived from "@/src/components/section/newArrived";
import TrendingSneaker from "@/src/components/section/trendingSneaker";
import FeaturedApparel from "@/src/components/section/featuredApparel";

const banners: Banner[] = [
  {
    id: "1",
    tag: "New",
    title: "Fresh drops\nevery week",
    subtitle: "Shop the latest releases",
    cta: "Browse now",
    href: "/browse",
    bg: "#0f172a",
    accent: "#08a05c",
  },
]

export default function Home() {
  return (
    <>
      <BannerCarousel banners={banners} />
      <Recommend />
      <Trending />
      <PopularBrands />
      <NewArrived />
      <TrendingSneaker />
      <FeaturedApparel />
    </>
  )
}