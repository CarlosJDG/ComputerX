import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import { CartProvider } from "@/lib/cart-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategoryCounts } from "@/lib/products";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ComputerX — PCs, componentes y servicio técnico",
    template: "%s · ComputerX",
  },
  description:
    "ComputerX vende PCs, componentes, celulares y periféricos en Ocaña y Bogotá. Ensamble, mantenimiento y pedidos por WhatsApp.",
  openGraph: {
    title: "ComputerX",
    description: "PCs, componentes originales y servicio técnico en Colombia.",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${outfit.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased">
        <CartProvider>
          <Suspense
            fallback={
              <div className="h-28 border-b border-white/5 bg-[#05070f]" />
            }
          >
            <SiteHeader categories={getCategoryCounts()} />
          </Suspense>
          <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-8 sm:px-6">
            {children}
          </main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
