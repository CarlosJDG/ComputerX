import Image from "next/image";
import Link from "next/link";
import { PAYMENT_METHODS } from "@/lib/payments";
import { STORE, WHATSAPP_NUMBERS, whatsappLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_0.8fr_auto]">
        <div>
          <p className="font-display text-lg font-semibold tracking-widest">
            COMPUTER
            <span className="text-cx-cyan">X</span>
          </p>
          <p className="mt-2 text-base text-cx-muted">
            Transformando tu vida digital
          </p>
          <p className="mt-2 max-w-xs text-base text-cx-muted">
            PCs, componentes y servicio técnico en {STORE.cities}.
          </p>
          <a
            href={`mailto:${STORE.email}`}
            className="mt-3 inline-block text-base text-cx-cyan hover:underline"
          >
            {STORE.email}
          </a>
        </div>

        <div className="text-base text-cx-muted">
          <p className="mb-3 font-medium text-white">Contacto</p>
          <ul className="space-y-2">
            <li>
              <SocialLink href={STORE.instagram} label={STORE.instagramHandle} network="Instagram" />
            </li>
            <li>
              <SocialLink href={STORE.facebook} label={STORE.facebookHandle} network="Facebook" />
            </li>
            <li>
              <SocialLink href={STORE.tiktok} label={STORE.tiktokHandle} network="TikTok" />
            </li>
          </ul>
          <p className="mt-4">
            <a
              className="text-base text-cx-cyan hover:underline"
              href={whatsappLink(
                "Hola ComputerX, quiero información.",
                WHATSAPP_NUMBERS.primary,
              )}
            >
              {WHATSAPP_NUMBERS.primaryLabel}
            </a>
          </p>
          <p>
            <a
              className="text-base text-cx-cyan hover:underline"
              href={whatsappLink(
                "Hola ComputerX, quiero información.",
                WHATSAPP_NUMBERS.secondary,
              )}
            >
              {WHATSAPP_NUMBERS.secondaryLabel}
            </a>
          </p>
        </div>

        <div className="text-base text-cx-muted">
          <p className="mb-3 font-medium text-white">Tienda</p>
          <Link href="/catalogo" className="block py-1 hover:text-cx-cyan">
            Catálogo
          </Link>
          <Link href="/carrito" className="block py-1 hover:text-cx-cyan">
            Carrito
          </Link>
          <Link href="/#servicios" className="block py-1 hover:text-cx-cyan">
            Servicios
          </Link>
          <Link href="/#garantia" className="block py-1 hover:text-cx-cyan">
            Garantía
          </Link>
          <Link href="/#pagos" className="block py-1 hover:text-cx-cyan">
            Medios de pago
          </Link>
        </div>

        <div className="text-center">
          <p className="mb-3 font-medium text-white">WhatsApp</p>
          <a
            href={whatsappLink("Hola ComputerX, quiero información.")}
            className="inline-block rounded-2xl bg-white p-3"
          >
            <Image
              src="/brand/whatsapp-qr.png"
              alt="Código QR para escribir a ComputerX por WhatsApp"
              width={168}
              height={168}
              className="h-40 w-40"
            />
          </a>
          <p className="mt-2 text-sm text-cx-muted">Escanéalo con la cámara</p>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 pb-8 sm:px-6">
        {PAYMENT_METHODS.map((method) => (
          <span
            key={method.id}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-cx-muted"
          >
            {method.label}
          </span>
        ))}
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-cx-muted">
        © {new Date().getFullYear()} ComputerX · {STORE.cities}
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  network,
}: {
  href: string;
  label: string;
  network: "Instagram" | "Facebook" | "TikTok";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-base text-cx-cyan hover:underline"
    >
      <SocialIcon network={network} />
      <span>
        {network} {label}
      </span>
    </a>
  );
}

function SocialIcon({ network }: { network: "Instagram" | "Facebook" | "TikTok" }) {
  const common = "h-5 w-5 shrink-0";
  if (network === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true" fill="currentColor">
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
      </svg>
    );
  }
  if (network === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true" fill="currentColor">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true" fill="currentColor">
      <path d="M14.5 3c.4 2.4 1.8 4.1 3.9 4.4v2.4c-1.3.1-2.5-.3-3.6-1.1v6.6c0 3.4-2.6 6.2-6.1 6.2S2.6 18.7 2.6 15.3 5.2 9 8.7 9c.4 0 .8 0 1.2.1v2.7a3.4 3.4 0 0 0-1.2-.2 3.6 3.6 0 0 0 0 7.2 3.5 3.5 0 0 0 3.5-3.6V3h2.3z" />
    </svg>
  );
}
