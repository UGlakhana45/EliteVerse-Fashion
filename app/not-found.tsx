import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-ink text-bone grid place-items-center p-8 text-center">
      <div>
        <p className="eyebrow text-bone/70 mb-4">404</p>
        <h1 className="text-display-lg mb-4">Off the rack.</h1>
        <p className="text-bone/70 mb-8">This page is unavailable.</p>
        <Link href="/" className="btn-outline border-bone text-bone hover:bg-bone hover:text-ink">Back Home</Link>
      </div>
    </main>
  );
}
