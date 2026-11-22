import { LicenseList } from "@/components/license-list";

export const metadata = {
  title: "Licencias y activaciones",
  description:
    "Licencias de Windows, Office y programas de diseño en ComputerX. Activación por WhatsApp. Ocaña y Bogotá.",
  alternates: { canonical: "/licencias" },
};

export default function LicenciasPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs tracking-[0.18em] text-cx-cyan uppercase">
          Categoría
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold">
          Licencias y activaciones
        </h1>
        <p className="mt-2 max-w-2xl text-cx-muted">
          Instalación y activación de Windows, Office y programas de diseño.
          El pedido se coordina por WhatsApp.
        </p>
      </div>
      <LicenseList />
    </div>
  );
}
