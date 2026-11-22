import { NextResponse } from "next/server";
import { notifyOrder, orderFromPayload } from "@/lib/order-notify";

export async function POST(request: Request) {
  try {
    const order = orderFromPayload(await request.json());
    if (order) await notifyOrder(order.message);
  } catch {
    /* El pedido por WhatsApp sigue aunque el correo falle. */
  }
  return NextResponse.json({ ok: true });
}
