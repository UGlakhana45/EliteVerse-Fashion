"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingBag, User } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { useState } from "react";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const count = useCartStore((s) => s.items.reduce((sum, i) => sum + i.qty, 0));
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bone/95 backdrop-blur">
      <div className="container flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center">
          <Image src="/images/brand/eliteverse-logo.png" alt="Eliteverse" width={48} height={48} className="h-10 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/account" aria-label="Account"><User className="h-5 w-5" /></Link>
          <Link href="/cart" className="relative" aria-label="Cart">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 ? <span className="absolute -right-2 -top-2 rounded-full bg-ink px-1.5 text-[10px] text-bone">{count}</span> : null}
          </Link>
          <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu"><Menu className="h-5 w-5" /></button>
        </div>
      </div>
      {open ? (
        <div className="border-t border-line md:hidden">
          <div className="container py-4 flex flex-col gap-3">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link" onClick={() => setOpen(false)}>{item.label}</Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
