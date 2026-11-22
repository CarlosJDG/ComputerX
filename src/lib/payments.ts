import type { PaymentMethodId } from "@/lib/types";

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  label: string;
  hint: string;
}[] = [
  {
    id: "nequi",
    label: "Nequi",
    hint: "Transferencia a Nequi.",
  },
  {
    id: "daviplata",
    label: "Daviplata",
    hint: "Transferencia a Daviplata.",
  },
  {
    id: "llaves",
    label: "Llaves / Bre-B",
    hint: "Es el mismo medio: llave Bre-B para pago inmediato.",
  },
  {
    id: "transferencia",
    label: "Bancos",
    hint: "Transferencia bancaria, incluida cuenta Nu.",
  },
  {
    id: "tarjeta",
    label: "Tarjeta por link",
    hint: "Crédito o débito solo con link de pago.",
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
