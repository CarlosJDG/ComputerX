import type { CartItem, PaymentMethodId } from "@/lib/types";
import { formatCOP } from "@/lib/format";
import { paymentLabel } from "@/lib/payments";

export type WhatsAppLine = {
  phone: string;
  handle: string;
  qr: string;
};

export const WHATSAPP_LINES: readonly WhatsAppLine[] = [
  {
    phone: "3159307284",
    handle: "@ComputerX",
    qr: "/brand/whatsapp-qr-computerx.png",
  },
  {
    phone: "3332305860",
    handle: "@ComputerX2",
    qr: "/brand/whatsapp-qr-computerx2.png",
  },
];

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "").replace(/^57/, "");
  if (digits.length === 10) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
  }
  return phone;
}

export function whatsappLink(
  message: string,
  phone = WHATSAPP_LINES[0].phone,
): string {
  const digits = phone.replace(/\D/g, "");
  const withCountry = digits.startsWith("57") ? digits : `57${digits}`;
  return `https://wa.me/${withCountry}?text=${encodeURIComponent(message)}`;
}

export function buildOrderMessage(opts: {
  customerName: string;
  phone: string;
  email?: string;
  address?: string;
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
    opts.email ? `Correo: ${opts.email}` : null,
    opts.address ? `Dirección: ${opts.address}` : null,
    `Medio de pago: ${paymentLabel(opts.payment)}`,
    opts.notes ? `Notas: ${opts.notes}` : null,
    "",
    "Productos:",
    ...lines,
    "",
    `Total: ${formatCOP(total)}`,
    "",
    "Quedo atent@ a la confirmación y datos de pago. Gracias.",
  ]
    .filter(Boolean)
    .join("\n");
}

export const STORE = {
  email: "computerxcol@gmail.com",
  cities: "Ocaña y Bogotá",
  instagram: "https://instagram.com/Computerxcol",
  instagramHandle: "@Computerxcol",
  facebook: "https://www.facebook.com/ComputerXcol",
  facebookHandle: "ComputerXcol",
  tiktok: "https://www.tiktok.com/@computerxcol",
  tiktokHandle: "@computerxcol",
  youtube: "https://www.youtube.com/@innovateaprendiendo7580",
  youtubeHandle: "@innovateaprendiendo7580",
};

