import nodemailer from "nodemailer";
import { buildOrderMessage } from "@/lib/whatsapp";
import { PAYMENT_METHODS } from "@/lib/payments";
import type { CartItem, PaymentMethodId } from "@/lib/types";

const RECIPIENTS = [
  "cdelgadog8484@gmail.com",
  "oxcimi146@gmail.com",
  "yasserleo7@gmail.com",
  "computerxcol@gmail.com",
];

const PAYMENT_IDS = new Set(PAYMENT_METHODS.map((method) => method.id));

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function orderFromPayload(body: unknown): {
  message: string;
} | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  const payment = data.payment;
  if (typeof payment !== "string" || !PAYMENT_IDS.has(payment as PaymentMethodId)) {
    return null;
  }
  if (!Array.isArray(data.items) || data.items.length === 0 || data.items.length > 40) {
    return null;
  }

  const items: CartItem[] = [];
  for (const raw of data.items) {
    if (!raw || typeof raw !== "object") return null;
    const item = raw as Record<string, unknown>;
    const name = clip(item.name, 180);
    const qty = Number(item.qty);
    const price = Number(item.price);
    if (!name || !Number.isFinite(qty) || qty < 1 || qty > 99) return null;
    if (!Number.isFinite(price) || price < 0 || price > 100_000_000) return null;
    items.push({
      productId: 0,
      slug: "",
      name,
      price: Math.round(price),
      image: null,
      qty: Math.round(qty),
    });
  }

  const customerName = clip(data.customerName, 120);
  const phone = clip(data.phone, 40);
  if (!customerName || !phone) return null;

  return {
    message: buildOrderMessage({
      customerName,
      phone,
      email: clip(data.email, 160),
      address: clip(data.address, 240),
      payment: payment as PaymentMethodId,
      notes: clip(data.notes, 500),
      items,
    }),
  };
}

export async function notifyOrder(message: string): Promise<void> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return;

  const port = Number(process.env.SMTP_PORT || 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: `ComputerX <${user}>`,
    to: RECIPIENTS,
    subject: "Nuevo pedido ComputerX",
    text: message,
  });
}
