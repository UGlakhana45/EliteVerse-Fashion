import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { AddToCart } from "@/components/shop/add-to-cart";
import { ProductGrid } from "@/components/shop/product-grid";
import { getProductBySlug, products } from "@/lib/products";
import { formatINR } from "@/lib/utils";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <SiteHeader />
      <main className="container py-16 grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          {product.images.slice(0, 3).map((img) => (
            <div key={img} className="relative aspect-square overflow-hidden border border-line">
              <Image src={img} alt={product.name} fill className="object-cover" />
            </div>
          ))}
        </div>
        <div className="lg:sticky lg:top-28 h-fit space-y-6">
          <p className="eyebrow">{product.gender} / leather jacket</p>
          <h1 className="text-display-sm">{product.name}</h1>
          <div className="flex gap-3 items-center">
            <p className="text-2xl font-semibold">{formatINR(product.priceSale)}</p>
            <p className="text-ink/45 line-through">{formatINR(product.priceMrp)}</p>
            <p className="text-rust">-{product.discountPct}%</p>
          </div>
          <p className="text-ink/75 leading-relaxed">{product.description}</p>
          <AddToCart slug={product.slug} sizes={product.sizes} />
          <div className="border-t border-line pt-6 space-y-2 text-sm text-ink/75">
            {product.highlights.map((h) => <p key={h}>• {h}</p>)}
          </div>
        </div>
      </main>
      <section className="container py-14">
        <h2 className="text-display-sm mb-8">You may also like</h2>
        <ProductGrid products={related} />
      </section>
      <SiteFooter />
    </>
  );
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}
