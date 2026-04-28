import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="container py-16 grid gap-10 md:grid-cols-4">
        <div>
          <p className="eyebrow mb-3">Eliteverse Fashion</p>
          <p className="text-sm text-ink/70">Premium leatherwear designed for modern Indian wardrobes.</p>
        </div>
        <div>
          <p className="font-medium mb-3">Shop</p>
          <div className="space-y-2 text-sm text-ink/70">
            <Link href="/men" className="block">Men</Link>
            <Link href="/women" className="block">Women</Link>
            <Link href="/shop" className="block">All Products</Link>
          </div>
        </div>
        <div>
          <p className="font-medium mb-3">Company</p>
          <div className="space-y-2 text-sm text-ink/70">
            <Link href="/about" className="block">About</Link>
            <Link href="/contact" className="block">Contact</Link>
            <Link href="/account" className="block">Account</Link>
          </div>
        </div>
        <div>
          <p className="font-medium mb-3">Contact</p>
          <div className="space-y-2 text-sm text-ink/70">
            <p>+91 7977864379</p>
            <p>support@eliteversefashion.com</p>
            <p>Lokmanya Nagar, Thane (W), Maharashtra</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
