import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-16 grid lg:grid-cols-2 gap-12">
        <section>
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="text-display-sm mb-6">Get in touch</h1>
          <form className="space-y-4">
            <input placeholder="Name" className="w-full border border-line bg-transparent px-4 py-3" />
            <input placeholder="Email" className="w-full border border-line bg-transparent px-4 py-3" />
            <input placeholder="Subject" className="w-full border border-line bg-transparent px-4 py-3" />
            <textarea placeholder="Message" className="w-full border border-line bg-transparent px-4 py-3 min-h-36" />
            <button className="btn-primary" type="submit">Send message</button>
          </form>
        </section>
        <section className="space-y-6 border border-line p-8 h-fit">
          <h2 className="text-display-sm">Contact Details</h2>
          <p>Phone: +91 7977864379</p>
          <p>Email: support@eliteversefashion.com</p>
          <p>Address: Lokmanya Nagar, Thane (W) 400606, Maharashtra, India</p>
          <iframe title="map" src="https://maps.google.com/maps?q=thane%20west&t=&z=13&ie=UTF8&iwloc=&output=embed" className="w-full h-64 border-0" loading="lazy" />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
