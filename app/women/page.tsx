import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductGrid } from "@/components/shop/product-grid";
import { womenProducts } from "@/lib/products";

export default function WomenPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-16">
        <p className="eyebrow mb-4">Women</p>
        <h1 className="text-display-md mb-10">Women&apos;s Leather Jackets</h1>
        <ProductGrid products={womenProducts} />
      </main>
      <SiteFooter />
    </>
  );
}
