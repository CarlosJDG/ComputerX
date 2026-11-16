"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart-context";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/carrito", label: "Carrito" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, ready } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#05070f]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="group flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-full border border-cx-cyan/40 glow-cyan">
            <Image
              src="/brand/logo.jpg"
              alt="ComputerX"
              fill
              className="object-cover"
              sizes="40px"
              priority
            />
          </span>
          <span className="font-display leading-tight">
            <span className="block text-sm font-semibold tracking-[0.18em] text-white sm:text-base">
              COMPUTER
              <span className="bg-gradient-to-b from-white to-cx-cyan bg-clip-text text-transparent">
                X
              </span>
            </span>
            <span className="hidden text-[10px] tracking-[0.12em] text-cx-muted uppercase sm:block">
              Transformando tu vida digital
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href.replace("/#servicios", "/catalogo")) ||
                  pathname === link.href ||
                  (link.href === "/carrito" && pathname === "/carrito") ||
                  (link.href === "/catalogo" && pathname.startsWith("/catalogo"));
            const isCart = link.href === "/carrito";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-md px-2.5 py-1.5 text-sm transition ${
                  active || (link.href.startsWith("/#") && pathname === "/")
                    ? "text-cx-cyan"
                    : "text-cx-muted hover:text-white"
                }`}
              >
                {link.label}
                {isCart && ready && count > 0 ? (
                  <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cx-cyan px-1 text-[11px] font-semibold text-cx-bg">
                    {count}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
