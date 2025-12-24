import dynamic from "next/dynamic";
import Preloader from "@/helper/Preloader";

// Statically import components that are above the fold
import SaleOffer from "@/components/SaleOffer";
import HeaderOne from "@/components/HeaderOne";
import BannerOne from "@/components/BannerOne";
import PopularOne from "@/components/PopularOne";
import ArrivalOne from "@/components/ArrivalOne";

// Dynamically import components that are below the fold
const FeaturedOne = dynamic(() => import("@/components/FeaturedOne"));
const SellingOne = dynamic(() => import("@/components/SellingOne"));
const FeaturedAuthor = dynamic(() => import("@/components/FeaturedAuthor"));
const PerformanceAuthor = dynamic(() => import("@/components/PerformanceAuthor"));
const BlogOne = dynamic(() => import("@/components/BlogOne"));
const BecomeSellerOne = dynamic(() => import("@/components/BecomeSellerOne"));
const BrandSectionOne = dynamic(() => import("@/components/BrandSectionOne"));
const FooterOne = dynamic(() => import("@/components/FooterOne"));

export const metadata = {
  title: "Digital Market Place NEXT Js Template",
  description:
    "DpMarket – Digital Products Marketplace NEXT JS Template – A versatile and meticulously designed set of templates crafted to elevate your Digital Products Marketplace content and experiences.",
};

const page = () => {
  return (
    <section className="change-gradient">
      {/* Preloader */}
      <Preloader />

      {/* SaleOffer */}
      <SaleOffer />

      {/* HeaderOne */}
      <HeaderOne />

      {/* BannerOne */}
      <BannerOne />

      {/* PopularOne */}
      <PopularOne />

      {/* ArrivalOne */}
      <ArrivalOne />

      {/* FeaturedOne */}
      <FeaturedOne />

      {/* SellingOne */}
      <SellingOne />

      {/* FeaturedAuthor */}
      <FeaturedAuthor />

      {/* PerformanceAuthor */}
      <PerformanceAuthor />

      {/* BlogOne */}
      <BlogOne />

      {/* BecomeSellerOne */}
      <BecomeSellerOne />

      {/* BrandSectionOne */}
      <BrandSectionOne />

      {/* FooterOne */}
      <FooterOne />
    </section>
  );
};

export default page;
