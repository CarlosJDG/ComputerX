import type { CartItem, PaymentMethodId } from "@/lib/types";
import { formatCOP } from "@/lib/format";
import { paymentLabel } from "@/lib/payments";

const PRIMARY = process.env.NEXT_PUBLIC_WHATSAPP_PRIMARY || "3005303130";

export function whatsappLink(message: string, phone = PRIMARY): string {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("57") ? digits : `57${digits}`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(opts: {
  customerName: string;
  phone: string;
  payment: PaymentMethodId;
  notes: string;
  items: CartItem[];
}): string {
  const lines = opts.items.map(
    (i) => `• ${i.qty}x ${i.name} — ${formatCOP(i.price * i.qty)}`,
  );
  const total = opts.items.reduce((s, i) => s + i.price * i.qty, 0);

  return [
    "¡Hola ComputerX! Quiero hacer este pedido:",
    "",
    `Nombre: ${opts.customerName}`,
    `Teléfono: ${opts.phone}`,
    `Medio de pago: ${paymentLabel(opts.payment)}`,
    opts.notes ? `Notas: ${opts.notes}` : null,
    "",
    "Productos:",
    ...lines,
    "",
    `Total: ${formatCOP(total)}`,
    "",
    "Quedo atento/a a la confirmación y datos de pago. Gracias.",
  ]
    .filter(Boolean)
    .join("\n");
}

export const WHATSAPP_NUMBERS = {
  primary: PRIMARY,
  secondary: process.env.NEXT_PUBLIC_WHATSAPP_SECONDARY || "3006902653",
};
