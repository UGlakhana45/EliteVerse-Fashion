import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductGrid } from "@/components/shop/product-grid";
import { menProducts } from "@/lib/products";

export default function MenPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-16">
        <p className="eyebrow mb-4">Men</p>
        <h1 className="text-display-md mb-10">Men&apos;s Leather Jackets</h1>
        <ProductGrid products={menProducts} />
      </main>
      <SiteFooter />
    </>
  );
}
