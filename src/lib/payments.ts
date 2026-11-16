import type { PaymentMethodId } from "@/lib/types";

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  hint: string;
}[] = [
  { id: "efectivo", label: "Efectivo", hint: "Pago en punto / contra entrega según acuerdo." },
  { id: "tarjeta", label: "Tarjeta", hint: "Datáfono presencial (crédito/débito)." },
  { id: "sistecredito", label: "Sistecrédito", hint: "Financiación con aprobación Sistecrédito." },
  { id: "nequi", label: "Nequi", hint: "Transferencia a Nequi — te confirmamos el número por WhatsApp." },
  { id: "daviplata", label: "Daviplata", hint: "Transferencia a Daviplata — datos por WhatsApp." },
  { id: "nu", label: "Nu", hint: "Transferencia a cuenta Nu." },
  { id: "transferencia", label: "Bancos", hint: "Transferencia bancaria tradicional." },
  { id: "llaves", label: "Llaves", hint: "Pago con llave Bre-B / llaves interbancarias." },
  { id: "bre-b", label: "Bre-B", hint: "Pago inmediato Bre-B." },
];

export function paymentLabel(id: PaymentMethodId): string {
  return PAYMENT_METHODS.find((m) => m.id === id)?.label ?? id;
}
