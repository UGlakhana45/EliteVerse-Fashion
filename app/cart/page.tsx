"use client";

import Link from "next/link";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getProductBySlug } from "@/lib/products";
import { formatINR } from "@/lib/utils";
import { useCartStore } from "@/lib/cart-store";

export default function CartPage() {
  const { items, setQty, remove } = useCartStore();
  const rows = items.map((item) => ({ ...item, product: getProductBySlug(item.slug) })).filter((x) => x.product);
  const subtotal = rows.reduce((sum, row) => sum + (row.product!.priceSale * row.qty), 0);

  return (
    <>
      <SiteHeader />
      <main className="container py-16">
        <h1 className="text-display-md mb-8">Your Bag</h1>
        {rows.length === 0 ? (
          <div className="border border-line p-10 text-center">
            <p className="text-ink/70 mb-6">Your cart is currently empty.</p>
            <Link href="/shop" className="btn-primary">Return to shop</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              {rows.map((row) => (
                <div key={`${row.slug}-${row.size}`} className="border border-line p-4 grid grid-cols-[1fr_auto] gap-4 items-center">
                  <div>
                    <p className="font-medium">{row.product!.name}</p>
                    <p className="text-sm text-ink/65">Size: {row.size}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button className="px-2 border" onClick={() => setQty(row.slug, row.size, row.qty - 1)}>-</button>
                      <span>{row.qty}</span>
                      <button className="px-2 border" onClick={() => setQty(row.slug, row.size, row.qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatINR(row.product!.priceSale * row.qty)}</p>
                    <button className="text-xs mt-2 underline" onClick={() => remove(row.slug, row.size)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <aside className="border border-line p-6 h-fit lg:sticky lg:top-28">
              <p className="font-medium mb-4">Order Summary</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Subtotal</span><span>{formatINR(subtotal)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>Free</span></div>
                <div className="flex justify-between font-semibold text-base pt-3 border-t border-line"><span>Total</span><span>{formatINR(subtotal)}</span></div>
              </div>
              <Link href="/checkout" className="btn-primary w-full mt-6">Checkout</Link>
            </aside>
          </div>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
