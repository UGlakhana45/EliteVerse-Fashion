"use client";

import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default function CheckoutPaymentPage() {
  const router = useRouter();
  return (
    <>
      <SiteHeader />
      <main className="container py-16 max-w-3xl">
        <p className="eyebrow mb-3">Checkout • Step 2 of 3</p>
        <h1 className="text-display-sm mb-8">Payment (Mock)</h1>
        <div className="space-y-4">
          <input placeholder="Card number" className="w-full border border-line bg-transparent px-4 py-3" />
          <div className="grid grid-cols-2 gap-4">
            <input placeholder="MM/YY" className="w-full border border-line bg-transparent px-4 py-3" />
            <input placeholder="CVV" className="w-full border border-line bg-transparent px-4 py-3" />
          </div>
          <button className="btn-primary" onClick={() => router.push('/checkout/success')}>Pay Now (Mock)</button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
