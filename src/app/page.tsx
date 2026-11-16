import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/hero-carousel";
import { ProductCard } from "@/components/product-card";
import { formatCOP } from "@/lib/format";
import { CIVIL_SERVICES, LICENSES, STORE_SERVICES } from "@/lib/offerings";
import { getFeaturedProducts } from "@/lib/products";
import { TUTORIALS, youtubeId } from "@/lib/tutorials";
import { PAYMENT_METHODS } from "@/lib/payments";
import { whatsappLink } from "@/lib/whatsapp";

const TRUST = [
  { title: "Envíos a toda Colombia", text: "Despacho coordinado y asegurado." },
  { title: "Productos 100% originales", text: "Equipos y componentes de marca." },
  { title: "Garantía directa", text: "La responde ComputerX con tu factura." },
  { title: "Varios medios de pago", text: "Nequi, Daviplata, llaves, bancos y link." },
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);

  return (
    <div className="space-y-16">
      <HeroCarousel />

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
                  className="object-contain bg-black/30 p-4"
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
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-cx-panel to-cx-purple/10 p-5"
            >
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
            </article>
          ))}
        </div>
      </section>

      <section id="licencias" className="scroll-mt-36 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
            Licencias y activaciones
          </h2>
          <p className="mt-2 max-w-2xl text-cx-muted">
            Instalación y activación de Windows, Office y programas de diseño.
            El pedido se coordina por WhatsApp.
          </p>
        </div>
        <ul className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-cx-panel/40">
          {LICENSES.map((item) => (
            <li
              key={item.name}
              className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5"
            >
              <div>
                <p className="font-medium text-white">{item.name}</p>
                <p className="text-sm text-cx-muted">{item.detail}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-display text-lg text-cx-cyan">
                  {item.price === null ? "Consultar" : formatCOP(item.price)}
                </p>
                <a
                  href={whatsappLink(
                    `Hola ComputerX, quiero ${item.name} (${item.detail}).`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/15 px-3 py-2 text-sm text-white hover:border-cx-cyan/40"
                >
                  Pedir
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="tutoriales" className="scroll-mt-36 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-wide sm:text-3xl">
            Tutoriales y consejos
          </h2>
          <p className="mt-2 max-w-2xl text-cx-muted">
            Videos del canal: armados, mantenimiento y tips. Si buscas uno en
            especial, escríbenos y te lo pasamos.
          </p>
        </div>
        {TUTORIALS.length === 0 ? (
          <a
            href={whatsappLink(
              "Hola ComputerX, quiero un tutorial o consejo del canal.",
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-xl bg-cx-cyan px-5 py-3 text-sm font-semibold text-cx-bg"
          >
            Pedir un tutorial
          </a>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {TUTORIALS.map((video) => {
              const id = youtubeId(video.url);
              return (
                <article
                  key={video.url}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-black/30"
                >
                  {id ? (
                    <iframe
                      className="aspect-video w-full"
                      src={`https://www.youtube-nocookie.com/embed/${id}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : null}
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block px-4 py-3 text-cx-cyan hover:underline"
                  >
                    {video.title}
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section id="pagos" className="scroll-mt-36 space-y-4">
        <h2 className="font-display text-2xl font-semibold">Medios de pago</h2>
        <p className="max-w-2xl text-sm leading-relaxed text-cx-muted">
          Priorizamos Nequi y Daviplata. Llaves y Bre-B son el mismo medio. Nu
          va aparte de los bancos. La tarjeta se paga con link, sin datáfono.
          No hacemos contraentrega en efectivo.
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
        <h2 className="font-display text-2xl font-semibold">Garantía directa</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-cx-muted">
          La garantía de componentes, ensambles y equipos se gestiona con
          ComputerX presentando la factura. Conserva factura y empaque. Atendemos
          desde Ocaña y Bogotá, con envíos al resto del país.
        </p>
      </section>
    </div>
  );
}
