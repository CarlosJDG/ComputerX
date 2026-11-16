import Link from "next/link";
import { WHATSAPP_NUMBERS, whatsappLink } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-lg font-semibold tracking-widest">
            COMPUTER
            <span className="text-cx-cyan">X</span>
          </p>
          <p className="mt-2 text-sm text-cx-muted">
            Transformando tu vida digital
          </p>
        </div>
        <div className="text-sm text-cx-muted">
          <p className="mb-2 font-medium text-white">Contacto</p>
          <p>
            Instagram:{" "}
            <a
              className="text-cx-cyan hover:underline"
              href="https://instagram.com/Computerxcol"
              target="_blank"
              rel="noreferrer"
            >
              @Computerxcol
            </a>
          </p>
          <p>
            Facebook:{" "}
            <a
              className="text-cx-cyan hover:underline"
              href="https://facebook.com/ComputerX"
              target="_blank"
              rel="noreferrer"
            >
              ComputerX
            </a>
          </p>
          <p className="mt-2">
            WhatsApp:{" "}
            <a
              className="text-cx-cyan hover:underline"
              href={whatsappLink("Hola ComputerX, quiero información.")}
            >
              {WHATSAPP_NUMBERS.primary}
            </a>
            {" / "}
            <a
              className="text-cx-cyan hover:underline"
              href={whatsappLink(
                "Hola ComputerX, quiero información.",
                WHATSAPP_NUMBERS.secondary,
              )}
            >
              {WHATSAPP_NUMBERS.secondary}
            </a>
          </p>
        </div>
        <div className="text-sm text-cx-muted">
          <p className="mb-2 font-medium text-white">Tienda</p>
          <Link href="/catalogo" className="block hover:text-cx-cyan">
            Catálogo
          </Link>
          <Link href="/carrito" className="block hover:text-cx-cyan">
            Carrito
          </Link>
          <Link href="/#servicios" className="block hover:text-cx-cyan">
            Servicios
          </Link>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-cx-muted">
        © {new Date().getFullYear()} ComputerX · Tecnología y servicio en Colombia
      </div>
    </footer>
  );
}
