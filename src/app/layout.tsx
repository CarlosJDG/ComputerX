import type { Metadata } from "next";
import { Outfit, Space_Grotesk } from "next/font/google";
import { Suspense } from "react";
import { CartProvider } from "@/lib/cart-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getCategoryCounts } from "@/lib/products";
import { SITE_URL, storeJsonLd } from "@/lib/seo";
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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ComputerX — Transformando tu vida digital",
    template: "%s · ComputerX",
  },
  description:
    "ComputerX. Transformando tu vida digital. PCs, componentes, celulares y servicio técnico en Ocaña y Bogotá. Pedidos por WhatsApp.",
  applicationName: "ComputerX",
  authors: [{ name: "ComputerX", url: SITE_URL }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "ComputerX",
    description: "Transformando tu vida digital",
    locale: "es_CO",
    type: "website",
    url: SITE_URL,
    siteName: "ComputerX",
  },
  twitter: {
    card: "summary",
    title: "ComputerX",
    description: "Transformando tu vida digital",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd()) }}
        />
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
