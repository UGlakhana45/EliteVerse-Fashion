import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { SmoothScroll } from "@/components/common/smooth-scroll";

const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fontSerif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "EliteVerse Fashion",
  description: "Premium leatherwear for modern wardrobes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontSerif.variable}`}>
      <body>
        <SmoothScroll />
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
