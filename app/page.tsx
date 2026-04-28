import Image from "next/image";
import Link from "next/link";
import { ProductGrid } from "@/components/shop/product-grid";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { products } from "@/lib/products";

export default function HomePage() {
  const featured = products.slice(0, 4);
  return (
    <>
      <SiteHeader />
      <main>
        <section className="container py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-8">
            <p className="eyebrow">Eliteverse Fashion</p>
            <h1 className="text-display-xl text-balance">Wear the craft.</h1>
            <p className="text-lg text-ink/70 max-w-xl">Premium leather jackets that blend timeless silhouettes with modern confidence. Designed to make the first look unforgettable.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/men" className="btn-primary">Shop Men</Link>
              <Link href="/women" className="btn-outline">Shop Women</Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden grain">
            <Image src="/images/products/EVLJ-BLK-001-IP.png" alt="Eliteverse leather" fill className="object-cover" priority />
          </div>
        </section>

        <section className="py-6 border-y border-line overflow-hidden">
          <div className="animate-marquee whitespace-nowrap text-sm uppercase tracking-[0.2em] text-ink/70">
            <span className="mx-4">Genuine Leather</span>
            <span className="mx-4">Hand-Stitched</span>
            <span className="mx-4">Made in India</span>
            <span className="mx-4">Premium Finishes</span>
            <span className="mx-4">Free shipping over ₹4,999</span>
            <span className="mx-4">Genuine Leather</span>
            <span className="mx-4">Hand-Stitched</span>
            <span className="mx-4">Made in India</span>
          </div>
        </section>

        <section className="container py-20 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">The Collection</p>
              <h2 className="text-display-md">Signature Picks</h2>
            </div>
            <Link href="/shop" className="editorial-link text-sm uppercase tracking-[0.18em]">View all</Link>
          </div>
          <ProductGrid products={featured} />
        </section>

        <section className="bg-cognac text-bone">
          <div className="container py-20 grid lg:grid-cols-2 gap-10 items-center">
            <Image src="/images/lifestyle/pexels-photo-1578997.jpg" alt="Story" width={1200} height={800} className="w-full h-auto object-cover" />
            <div>
              <p className="eyebrow text-bone/70 mb-4">Story</p>
              <h3 className="text-display-sm mb-6">Where craftsmanship meets street-ready edge.</h3>
              <p className="text-bone/80 leading-relaxed">Every Eliteverse jacket is cut from premium leather, stitched with precision, and built for daily wear. You own the look. We perfect the details.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
