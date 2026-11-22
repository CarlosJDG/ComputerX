import { formatCOP } from "@/lib/format";
import { LICENSES } from "@/lib/offerings";
import { whatsappLink } from "@/lib/whatsapp";

export function LicenseList() {
  return (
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
  );
}
