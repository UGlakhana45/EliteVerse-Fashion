"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const schema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  address: z.string().min(8),
  city: z.string().min(2),
  pincode: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

export default function CheckoutAddressPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  return (
    <>
      <SiteHeader />
      <main className="container py-16 max-w-3xl">
        <p className="eyebrow mb-3">Checkout • Step 1 of 3</p>
        <h1 className="text-display-sm mb-8">Shipping Address</h1>
        <form className="space-y-4" onSubmit={handleSubmit(() => router.push('/checkout/payment'))}>
          {[
            ["fullName", "Full Name"],
            ["email", "Email"],
            ["phone", "Phone"],
            ["address", "Address"],
            ["city", "City"],
            ["pincode", "Pincode"],
          ].map(([key, label]) => (
            <label key={key} className="block">
              <span className="text-sm mb-1 block">{label}</span>
              <input {...register(key as keyof FormData)} className="w-full border border-line bg-transparent px-4 py-3" />
              {errors[key as keyof FormData] ? <span className="text-xs text-rust">{errors[key as keyof FormData]?.message as string}</span> : null}
            </label>
          ))}
          <button className="btn-primary mt-6">Continue to Payment</button>
        </form>
      </main>
      <SiteFooter />
    </>
  );
}
