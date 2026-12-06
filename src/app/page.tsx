import { Hero } from "@/components/Hero";
import { Categories } from "@/components/Categories";
import { ProductGrid } from "@/components/ProductGrid";
import { PromoBanner } from "@/components/PromoBanner";
import { WhyShop } from "@/components/WhyShop";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProductGrid />
      <PromoBanner />
      <WhyShop />
    </>
  );
}
