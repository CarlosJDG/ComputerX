"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { formatPhone, WHATSAPP_LINES, whatsappLink } from "@/lib/whatsapp";

export function SiteHeader() {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();
  const { count } = useCart();
  const [showCount, setShowCount] = useState(false);
  const [query, setQuery] = useState(params.get("q") ?? "");
  const currentQuery = params.get("q") ?? "";

  useEffect(() => {
    setShowCount(true);
  }, []);

  useEffect(() => {
    setQuery(currentQuery);
  }, [currentQuery]);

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
