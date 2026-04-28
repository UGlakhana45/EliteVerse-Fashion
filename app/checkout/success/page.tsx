import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export default function CheckoutSuccessPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-20 text-center max-w-2xl">
        <p className="eyebrow mb-4">Order Confirmed</p>
        <h1 className="text-display-md mb-4">Thank you for your order.</h1>
        <p className="text-ink/70 mb-8">This is a mock checkout flow for demo purposes. Order ID: EV-2026-0412.</p>
        <Link href="/shop" className="btn-primary">Continue Shopping</Link>
      </main>
      <SiteFooter />
    </>
  );
}
