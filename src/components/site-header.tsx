"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { categoryLabel } from "@/lib/format";
import { useCart } from "@/lib/cart-context";
import { formatPhone, WHATSAPP_LINES, whatsappLink } from "@/lib/whatsapp";

export function SiteHeader({
  categories,
}: {
  categories: { category: string; count: number }[];
}) {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [showCount, setShowCount] = useState(false);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const menuRef = useRef<HTMLDivElement>(null);
  const currentQuery = params.get("q") ?? "";
  const searchKey = params.toString();

  useEffect(() => {
    setShowCount(true);
  }, []);

  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

  useEffect(() => {
    setOpen(false);
  }, [pathname, searchKey]);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, [open]);

  function onSearch(event: FormEvent) {
    event.preventDefault();
    const next = query.trim();
    router.push(next ? `/catalogo?q=${encodeURIComponent(next)}` : "/catalogo");
  }

  const cartActive = pathname === "/carrito";

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-white/10 bg-[#07101f] px-3 py-2">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap sm:gap-x-4">
          <p className="text-center text-[11px] leading-relaxed text-cx-muted sm:text-xs">
            Envíos asegurados a toda Colombia
            <span className="mx-1.5 text-white/25">|</span>
            Garantía directa en componentes y ensambles
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {WHATSAPP_LINES.map((line) => (
              <a
                key={line.phone}
                href={whatsappLink("Hola ComputerX, quiero asesoría.", line.phone)}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] transition hover:border-cx-cyan/40 sm:text-xs"
              >
                <span className="font-semibold tracking-wide text-white">{line.handle}</span>
                <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                <span className="tabular-nums text-cx-cyan">{formatPhone(line.phone)}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-white/5 bg-[#05070f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex shrink-0 items-center gap-3">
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

          <form
            onSubmit={onSearch}
            className="order-last flex w-full min-w-0 flex-1 items-center md:order-none"
            role="search"
          >
            <label className="sr-only" htmlFor="site-search">
              Buscar productos
            </label>
            <input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busca tarjetas gráficas, procesadores, periféricos o PCs…"
              className="w-full rounded-full border border-white/10 bg-black/30 px-4 py-2.5 text-sm text-white outline-none placeholder:text-cx-muted focus:border-cx-cyan"
            />
            <button
              type="submit"
              className="ml-2 shrink-0 rounded-full bg-cx-cyan px-4 py-2.5 text-sm font-semibold text-cx-bg"
            >
              Buscar
            </button>
          </form>

          <nav className="ml-auto flex items-center gap-1 sm:gap-2">
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                aria-expanded={open}
                aria-haspopup="true"
                onClick={() => setOpen((value) => !value)}
                className={`rounded-md px-2.5 py-1.5 text-sm transition ${
                  pathname.startsWith("/catalogo")
                    ? "text-cx-cyan"
                    : "text-cx-muted hover:text-white"
                }`}
              >
                Categorías
              </button>
              {open ? (
                <div className="fixed inset-x-4 top-36 z-50 max-h-[70vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b1224] p-2 shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80">
                  <Link
                    href="/catalogo"
                    className="block rounded-lg px-3 py-2 text-sm text-cx-cyan hover:bg-white/5"
                  >
                    Ver todo el catálogo
                  </Link>
                  {categories.map((item) => (
                    <Link
                      key={item.category}
                      href={`/catalogo?categoria=${encodeURIComponent(item.category)}`}
                      className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm text-white/90 hover:bg-white/5"
                    >
                      <span>{categoryLabel(item.category)}</span>
                      <span className="text-xs text-cx-muted">{item.count}</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            <Link
              href="/#servicios"
              className="rounded-md px-2.5 py-1.5 text-sm text-cx-muted transition hover:text-white"
            >
              Servicios
            </Link>
            <Link
              href="/carrito"
              className={`rounded-md px-2.5 py-1.5 text-sm transition ${
                cartActive ? "text-cx-cyan" : "text-cx-muted hover:text-white"
              }`}
            >
              Carrito
              {showCount && count > 0 ? (
                <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-cx-cyan px-1 text-[11px] font-semibold text-cx-bg">
                  {count}
                </span>
              ) : null}
            </Link>
            <a
              href={whatsappLink(
                "Hola ComputerX, quiero asesoría.",
                WHATSAPP_LINES[0].phone,
              )}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                const message = "Hola ComputerX, quiero asesoría.";
                for (const line of WHATSAPP_LINES.slice(1)) {
                  window.open(
                    whatsappLink(message, line.phone),
                    "_blank",
                    "noopener,noreferrer",
                  );
                }
              }}
              className="rounded-full bg-[#25D366] px-3 py-1.5 text-sm font-semibold text-[#05210f]"
            >
              WhatsApp
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
