export type Product = {
  id: number;
  sku: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  price: number;
  cost: number | null;
  markup: number | null;
  image: string | null;
  active: boolean;
};

export type CartItem = {
  productId: number;
  slug: string;
  name: string;
  price: number;
  image: string | null;
  qty: number;
};

export type PaymentMethodId =
  | "efectivo"
  | "tarjeta"
  | "sistecredito"
  | "nequi"
  | "daviplata"
  | "nu"
  | "transferencia"
  | "llaves"
  | "bre-b";
