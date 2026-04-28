import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function AccountPage() {
  return (
    <>
      <SiteHeader />
      <main className="container py-16 max-w-xl">
        <p className="eyebrow mb-3">Account</p>
        <h1 className="text-display-sm mb-8">Sign in</h1>
        <div className="space-y-4">
          <input placeholder="Email" className="w-full border border-line bg-transparent px-4 py-3" />
          <input type="password" placeholder="Password" className="w-full border border-line bg-transparent px-4 py-3" />
          <button className="btn-primary">Sign in</button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
