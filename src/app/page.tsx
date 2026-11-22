import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CategoryNav } from "@/components/category-nav";
import { HeroCarousel } from "@/components/hero-carousel";
import { LicenseList } from "@/components/license-list";
import { ProductCard } from "@/components/product-card";
import { TutorialGrid } from "@/components/tutorial-grid";
import { formatCOP } from "@/lib/format";
import { CIVIL_SERVICES, STORE_SERVICES } from "@/lib/offerings";
import { getCategoryCounts, getFeaturedProducts } from "@/lib/products";
import { YOUTUBE_CHANNEL } from "@/lib/tutorials";
import { PAYMENT_METHODS } from "@/lib/payments";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const TRUST = [
  {
    title: "Envíos seguros y nacionales",
    text: "Despachos coordinados a todo el país.",
  },
  {
    title: "Garantía de originalidad",
    text: "Componentes y equipos 100% legales.",
  },
  {
    title: "Soporte y garantía directa",
    text: "Respaldo local ágil con tu factura.",
  },
  {
    title: "Múltiples medios de pago",
    text: "Nequi, Daviplata, transferencias y PSE.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);

  return (
    <div className="space-y-16">
      <div className="grid items-start gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        <CategoryNav categories={getCategoryCounts()} current="" query="" />
        <HeroCarousel />
      </div>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-white/10 bg-cx-panel/50 px-4 py-4"
          >
            <h2 className="font-display text-base text-white">{item.title}</h2>
            <p className="mt-1 text-sm text-cx-muted">{item.text}</p>
          </article>
        ))}
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
              Destacados
            </h2>
            <p className="mt-2 max-w-2xl text-cx-muted">
              Una muestra de cada línea: torres, portátiles, componentes,
              monitores y un celular. No es un listado de lo más barato.
            </p>
          </div>
          <Link href="/catalogo" className="text-sm text-cx-cyan hover:underline">
            Ver todo el catálogo
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section id="servicios" className="scroll-mt-36 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
            Nuestros servicios
          </h2>
          <p className="mt-2 max-w-2xl text-cx-muted">
            Ensamble, mantenimiento y equipos. También planos y software, más
            abajo.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STORE_SERVICES.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-2xl border border-cx-cyan/25 bg-cx-panel/70"
            >
                <div className="relative h-40">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className={
                    service.fit === "cover"
                      ? "object-cover"
                      : "object-contain bg-black/30 p-4"
                  }
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="space-y-3 p-5">
                <h3 className="font-display text-lg text-white">{service.title}</h3>
                <p className="text-sm leading-relaxed text-cx-muted">{service.text}</p>
                {service.price ? (
                  <p className="font-display text-xl text-cx-cyan">
                    {formatCOP(service.price)}
                  </p>
                ) : null}
                {service.href ? (
                  <Link
                    href={service.href}
                    className="inline-flex rounded-xl bg-cx-cyan px-4 py-2.5 text-sm font-semibold text-cx-bg"
                  >
                    {service.cta}
                  </Link>
                ) : (
                  <a
                    href={whatsappLink(service.message ?? "Hola ComputerX.")}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-xl bg-cx-cyan px-4 py-2.5 text-sm font-semibold text-cx-bg"
                  >
                    {service.cta}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="ingenieria" className="scroll-mt-36 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
            Ingeniería civil
          </h2>
          <p className="mt-2 max-w-2xl text-cx-muted">
            Renders y planos. El valor es por metro cuadrado y se confirma por
            WhatsApp.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {CIVIL_SERVICES.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-cx-panel to-cx-purple/10"
            >
              <div className="relative h-40">
                <Image
                  src="/brand/servicio-ingenieria.jpg"
                  alt={`Imagen de ${service.title}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
              <h3 className="font-display text-lg text-white">{service.title}</h3>
              <p className="mt-3 font-display text-2xl text-cx-cyan">
                {formatCOP(service.price)}
              </p>
              <p className="text-sm text-cx-muted">{service.unit}</p>
              <a
                href={whatsappLink(
                  `Hola ComputerX, quiero cotizar ${service.title} a ${formatCOP(service.price)} ${service.unit}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex rounded-xl border border-cx-cyan/40 px-4 py-2.5 text-sm text-cx-cyan"
              >
                Cotizar por WhatsApp
              </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="licencias" className="scroll-mt-36 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-cx-cyan uppercase">
              Categoría
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide sm:text-3xl">
              Licencias y activaciones
            </h2>
            <p className="mt-2 max-w-2xl text-cx-muted">
              Instalación y activación de Windows, Office y programas de diseño.
            </p>
          </div>
          <Link href="/licencias" className="text-sm text-cx-cyan hover:underline">
            Ver la categoría
          </Link>
        </div>
        <LicenseList />
      </section>

      <section id="tutoriales" className="scroll-mt-36 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.18em] text-cx-cyan uppercase">
              Categoría
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-wide sm:text-3xl">
              Tutoriales y consejos
            </h2>
            <p className="mt-2 max-w-2xl text-cx-muted">
              Videos recomendados del canal.
            </p>
          </div>
          <a
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noreferrer"
            className="text-base text-cx-cyan hover:underline"
          >
            Canal de YouTube
          </a>
        </div>
        <TutorialGrid />
      </section>

      <section id="pagos" className="scroll-mt-36 space-y-4">
        <h2 className="font-display text-2xl font-semibold">Medios de pago</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-cx-muted">
          Nequi, Daviplata, llaves Bre-B, bancos —incluida cuenta Nu— y tarjeta
          por link de pago. No hacemos contraentrega en efectivo.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PAYMENT_METHODS.map((method) => (
            <article
              key={method.id}
              className="rounded-2xl border border-white/10 bg-cx-panel/50 p-4"
            >
              <h3 className="font-medium text-white">{method.label}</h3>
              <p className="mt-1 text-sm text-cx-muted">{method.hint}</p>
            </article>
          ))}
        </div>
        <Link
          href="/carrito"
          className="inline-flex rounded-xl border border-cx-cyan/40 px-5 py-2.5 text-sm text-cx-cyan"
        >
          Ir al carrito
        </Link>
      </section>

      <section id="garantia" className="scroll-mt-36 rounded-2xl border border-white/10 bg-cx-panel/40 p-6">
        <h2 className="font-display text-2xl font-semibold">
          Soporte y Garantía Directa
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cx-muted">
          Respaldamos tus equipos y componentes directamente desde Ocaña y
          Bogotá con cobertura nacional. Presenta tu factura y conserva los
          empaques originales para una gestión rápida y ágil.
        </p>
      </section>
    </div>
  );
}
