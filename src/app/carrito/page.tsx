import { CartLines } from "@/components/cart-lines";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata = {
  title: "Carrito y pedido",
};

export default function CarritoPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-wide">
          Carrito
        </h1>
        <p className="mt-2 max-w-2xl text-cx-muted">
          Revisa tu pedido y envíalo por WhatsApp. Te confirmamos disponibilidad
          y te pasamos los datos de pago (Nequi, Daviplata, Nu, bancos, llaves,
          Bre-B, efectivo, tarjeta o Sistecrédito).
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <CartLines />
        <CheckoutForm />
      </div>
    </div>
  );
}
