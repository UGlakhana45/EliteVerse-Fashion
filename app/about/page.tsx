import Image from "next/image";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-16 space-y-16">
        <section className="max-w-4xl">
          <p className="eyebrow mb-4">About us</p>
          <h1 className="text-display-lg mb-6">From concept to style: the birth of Eliteverse Fashion.</h1>
          <p className="text-lg text-ink/75 leading-relaxed">We blend timeless style with modern convenience to create exclusive, high-quality leather apparel crafted for comfort, durability, and confident everyday wear.</p>
        </section>
        <section className="grid lg:grid-cols-2 gap-10 items-center">
          <Image src="/images/lifestyle/hl1sv8B7S4W4fvdTDqLlUQ.png" alt="Craft" width={1312} height={736} className="w-full h-auto" />
          <div className="space-y-4">
            <h2 className="text-display-sm">Quality Assurance</h2>
            <p className="text-ink/75">Our pursuit of excellence starts with meticulous sourcing and ends with rigorous quality control, ensuring each piece meets the highest standards before reaching your wardrobe.</p>
          </div>
        </section>
        <section className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-4 lg:order-1 order-2">
            <h2 className="text-display-sm">Customer-First Experience</h2>
            <p className="text-ink/75">From tailored recommendations to effortless returns, every element of our service is designed to make your shopping journey smooth and satisfying.</p>
          </div>
          <Image src="/images/lifestyle/pexels-photo-1578997.jpg" alt="Customer first" width={1880} height={1255} className="w-full h-auto lg:order-2 order-1" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
