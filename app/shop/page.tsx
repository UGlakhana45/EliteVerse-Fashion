import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProductGrid } from "@/components/shop/product-grid";
import { products } from "@/lib/products";

export default function ShopPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-16">
        <p className="eyebrow mb-4">Shop</p>
        <h1 className="text-display-md mb-10">All Products</h1>
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="border border-line p-6 h-fit lg:sticky lg:top-28">
            <p className="text-sm uppercase tracking-[0.18em] mb-5">Filters</p>
            <div className="space-y-4 text-sm text-ink/70">
              <p>Gender: Men, Women</p>
              <p>Color: Black, Brown, Maroon, Red</p>
              <p>Price: ₹3,499 to ₹3,999</p>
              <p>Size: S, M, L, XL, XXL</p>
            </div>
          </aside>
          <ProductGrid products={products} />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
