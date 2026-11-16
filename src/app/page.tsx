import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getFeaturedProducts, catalogStats } from "@/lib/products";
import { WHATSAPP_NUMBERS, whatsappLink } from "@/lib/whatsapp";

const SERVICES = [
  {
    title: "Ensamble gamer y profesional",
    text: "Armamos tu PC a la medida: rendimiento, refrigeración y estética.",
  },
  {
    title: "Computadores y componentes",
    text: "Portátiles, torres, RAM, SSD, GPUs y periféricos listos para entregar.",
  },
  {
    title: "Mantenimiento",
    text: "Diagnóstico, limpieza, upgrades y recuperación de equipos.",
  },
  {
    title: "Instalación de programas",
    text: "Sistemas, Office, drivers y software esencial configurado.",
  },
  {
    title: "Celulares: venta y reparación",
    text: "Equipos nuevos y soporte técnico para que no te quedes sin conectarte.",
  },
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const stats = catalogStats();

  return (
    <div className="space-y-20">
      {/* Hero — brand first, full-bleed visual plane */}
      <section className="relative -mx-4 overflow-hidden sm:-mx-6">
        <div className="absolute inset-0">
          <Image
            src="/brand/servicios.jpg"
            alt=""
            fill
            priority
            className="object-cover opacity-40"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05070f] via-[#05070f]/85 to-[#05070f]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070f] via-transparent to-[#05070f]/50" />
        </div>

        <div className="relative mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
          <div className="animate-fade-up flex items-center gap-4">
            <div className="relative h-20 w-20 animate-float overflow-hidden rounded-full border border-cx-cyan/50 glow-cyan sm:h-24 sm:w-24">
              <Image
                src="/brand/logo.jpg"
                alt="Logo ComputerX"
                fill
                className="object-cover"
                sizes="96px"
                priority
              />
            </div>
            <div>
              <h1 className="font-display text-4xl font-bold tracking-[0.12em] text-white sm:text-6xl">
                COMPUTER
                <span className="bg-gradient-to-b from-white to-cx-cyan bg-clip-text text-transparent">
                  X
                </span>
              </h1>
              <div className="mt-2 h-px w-full max-w-[14rem] bg-gradient-to-r from-cx-cyan to-transparent animate-pulse-glow" />
              <p className="mt-2 font-display text-xs tracking-[0.28em] text-white/90 uppercase sm:text-sm">
                Transformando tu vida digital
              </p>
            </div>
          </div>

          <p className="animate-fade-up-delay mt-8 max-w-xl text-base text-cx-muted sm:text-lg">
            Tecnología, componentes y servicio con la energía de una marca
            hecha para el presente digital.
          </p>

          <div className="animate-fade-up-delay-2 mt-8 flex flex-wrap gap-3">
            <Link
              href="/catalogo"
              className="rounded-xl bg-cx-cyan px-6 py-3 font-display text-sm font-semibold tracking-wide text-cx-bg transition hover:bg-white"
            >
              Ver catálogo
            </Link>
            <a
              href={whatsappLink("Hola ComputerX, quiero asesoría.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-cx-cyan/50 px-6 py-3 font-display text-sm font-semibold tracking-wide text-cx-cyan transition hover:bg-cx-cyan/10"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Productos", value: String(stats.total) },
          { label: "Categorías", value: String(stats.categories) },
          { label: "Pedidos", value: "WhatsApp" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-cx-panel/40 px-5 py-4"
          >
            <p className="text-xs tracking-wider text-cx-muted uppercase">
              {item.label}
            </p>
            <p className="mt-1 font-display text-2xl text-cx-cyan">
              {item.value}
            </p>
          </div>
        ))}
      </section>

      <section id="servicios" className="scroll-mt-24 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
            Nuestros servicios
          </h2>
          <p className="mt-2 max-w-2xl text-cx-muted">
            Del ensamble a la reparación: acompañamos tu setup de punta a punta.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <article
              key={service.title}
              className="rounded-2xl border border-cx-cyan/25 bg-gradient-to-br from-cx-panel/80 to-cx-purple/10 p-5 glow-purple"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <h3 className="font-display text-lg text-white">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-cx-muted">
                {service.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
              Destacados
            </h2>
            <p className="mt-2 text-cx-muted">
              Selección del catálogo para empezar a explorar.
            </p>
          </div>
          <Link href="/catalogo" className="text-sm text-cx-cyan hover:underline">
            Ver todo →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl border border-white/10">
        <div className="grid md:grid-cols-2 md:items-center">
          <div className="relative flex items-center justify-center bg-black/25">
            <Image
              src="/brand/medios-pago.jpg"
              alt="Medios de pago ComputerX"
              width={723}
              height={904}
              className="h-auto w-full object-contain"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 bg-cx-panel/70 p-8">
            <h2 className="font-display text-2xl font-semibold">Medios de pago</h2>
            <p className="text-sm leading-relaxed text-cx-muted">
              Efectivo, tarjeta presencial, Sistecrédito, Nequi, Daviplata, Nu,
              bancos, llaves y Bre-B. El pedido se confirma por WhatsApp — sin
              pasarela de tarjetas en línea por ahora.
            </p>
            <p className="text-sm text-cx-muted">
              Escríbenos:{" "}
              <a
                className="text-cx-cyan hover:underline"
                href={whatsappLink("Hola, quiero información de pago.")}
              >
                {WHATSAPP_NUMBERS.primary}
              </a>{" "}
              / {WHATSAPP_NUMBERS.secondary}
            </p>
            <Link
              href="/carrito"
              className="w-fit rounded-xl border border-cx-cyan/40 px-5 py-2.5 text-sm text-cx-cyan transition hover:bg-cx-cyan/10"
            >
              Ir al carrito
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
