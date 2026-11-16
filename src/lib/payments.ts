import type { PaymentMethodId } from "@/lib/types";

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  hint: string;
}[] = [
  {
    id: "nequi",
    label: "Nequi",
    hint: "Transferencia a Nequi. Te confirmamos el número por WhatsApp.",
  },
  {
    id: "daviplata",
    label: "Daviplata",
    hint: "Transferencia a Daviplata. Te enviamos los datos por WhatsApp.",
  },
  {
    id: "llaves",
    label: "Llaves / Bre-B",
    hint: "Es el mismo medio: llave Bre-B para pago inmediato.",
  },
  {
    id: "nu",
    label: "Nu",
    hint: "Transferencia a cuenta Nu. No es una transferencia bancaria tradicional.",
  },
  {
    id: "transferencia",
    label: "Bancos",
    hint: "Transferencia a cuenta bancaria. Te pasamos los datos por WhatsApp.",
  },
  {
    id: "tarjeta",
    label: "Tarjeta por link",
    hint: "Crédito o débito solo con link de pago. No tenemos datáfono.",
  },
  {
    id: "sistecredito",
    label: "Sistecrédito",
    hint: "Financiación sujeta a aprobación de Sistecrédito.",
  },
];

export function paymentLabel(id: PaymentMethodId): string {
  return PAYMENT_METHODS.find((m) => m.id === id)?.label ?? id;
}
