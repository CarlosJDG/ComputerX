import Image from "next/image";
import Link from "next/link";
import { LegalLinks } from "@/components/legal-links";
import { formatPhone, STORE, WHATSAPP_LINES, whatsappLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr_1fr_0.8fr_auto]">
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
            className="mt-3 inline-flex items-center gap-2 text-base text-cx-cyan hover:underline"
          >
            <EmailIcon />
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
            <li>
              <SocialLink href={STORE.youtube} label={STORE.youtubeHandle} network="YouTube" />
            </li>
          </ul>
          <ul className="mt-4 space-y-2">
            {WHATSAPP_LINES.map((line) => (
              <li key={line.phone}>
                <a
                  className="text-base text-cx-cyan hover:underline"
                  href={whatsappLink(
                    "Hola ComputerX, quiero información.",
                    line.phone,
                  )}
                >
                  {line.handle} {formatPhone(line.phone)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-base text-cx-muted">
          <LegalLinks />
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
          <Link href="/licencias" className="block py-1 hover:text-cx-cyan">
            Licencias
          </Link>
          <Link href="/tutoriales" className="block py-1 hover:text-cx-cyan">
            Tutoriales
          </Link>
        </div>

        <div className="text-center">
          <p className="mb-3 font-medium text-white">WhatsApp</p>
          <div className="flex flex-wrap justify-center gap-3">
            {WHATSAPP_LINES.map((line) => (
              <a
                key={line.phone}
                href={whatsappLink("Hola ComputerX, quiero información.", line.phone)}
                className="inline-block rounded-2xl bg-white p-2 text-center"
              >
                <Image
                  src={line.qr}
                  alt={`Código QR de ${line.handle}`}
                  width={128}
                  height={128}
                  className="h-28 w-28"
                />
                <p className="mt-1 text-sm font-medium text-black">{line.handle}</p>
                <p className="text-xs text-black/70">{formatPhone(line.phone)}</p>
              </a>
            ))}
          </div>
          <p className="mt-2 text-sm text-cx-muted">Escanéalo con la cámara</p>
        </div>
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
  network: "Instagram" | "Facebook" | "TikTok" | "YouTube";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 text-base text-cx-cyan hover:underline"
    >
      <SocialIcon network={network} />
      <span className="text-base">{label}</span>
    </a>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true" fill="currentColor">
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11zm2.2.8 6.2 4.1a1 1 0 0 0 1.1 0l6.3-4.1a.5.5 0 0 0-.3-.9h-13a.5.5 0 0 0-.3.9z" />
    </svg>
  );
}

function SocialIcon({
  network,
}: {
  network: "Instagram" | "Facebook" | "TikTok" | "YouTube";
}) {
  const common = "h-6 w-6 shrink-0";
  if (network === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true" fill="currentColor">
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
      </svg>
    );
  }
  if (network === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true" fill="currentColor">
        <path d="M23 12.2s0-3.2-.4-4.6c-.2-.9-.9-1.6-1.8-1.8C19.2 5.4 12 5.4 12 5.4s-7.2 0-8.8.4c-.9.2-1.6.9-1.8 1.8C1 9 1 12.2 1 12.2s0 3.2.4 4.6c.2.9.9 1.6 1.8 1.8 1.6.4 8.8.4 8.8.4s7.2 0 8.8-.4c.9-.2 1.6-.9 1.8-1.8.4-1.4.4-4.6.4-4.6zM9.8 15.5v-6.6l6.2 3.3-6.2 3.3z" />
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
