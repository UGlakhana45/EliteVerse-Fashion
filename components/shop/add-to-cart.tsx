"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/cart-store";
import { toast } from "sonner";

export function AddToCart({ slug, sizes }: { slug: string; sizes: string[] }) {
  const [size, setSize] = useState(sizes[0] ?? "M");
  const add = useCartStore((s) => s.add);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button key={s} type="button" onClick={() => setSize(s)} className={`px-3 py-2 border text-sm ${size === s ? "bg-ink text-bone border-ink" : "border-line"}`}>
            {s}
          </button>
        ))}
      </div>
      <button
        className="btn-primary w-full"
        onClick={() => {
          add(slug, size);
          toast.success("Added to bag");
        }}
      >
        Add to Bag
      </button>
    </div>
  );
}
