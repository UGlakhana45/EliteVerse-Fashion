"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";
import { formatINR } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="grid-card">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <Image src={product.images[0]} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
      </Link>
      <div className="p-4 space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-ink/60">{product.gender}</p>
        <Link href={`/shop/${product.slug}`} className="line-clamp-2 font-medium leading-tight">{product.name}</Link>
        <div className="flex items-center gap-2 text-sm">
          <span className="font-semibold">{formatINR(product.priceSale)}</span>
          <span className="text-ink/45 line-through">{formatINR(product.priceMrp)}</span>
          <span className="text-rust">-{product.discountPct}%</span>
        </div>
      </div>
    </article>
  );
}
