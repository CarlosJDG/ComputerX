import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <p className="font-display text-5xl text-cx-cyan">404</p>
      <h1 className="font-display text-2xl">Página no encontrada</h1>
      <Link href="/catalogo" className="text-cx-cyan hover:underline">
        Volver al catálogo
      </Link>
    </div>
  );
}
