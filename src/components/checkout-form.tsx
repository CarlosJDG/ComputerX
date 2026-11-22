"use client";

import { FormEvent, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { PAYMENT_METHODS } from "@/lib/payments";
import type { PaymentMethodId } from "@/lib/types";
import { buildOrderMessage, formatPhone, WHATSAPP_LINES, whatsappLink } from "@/lib/whatsapp";
import { formatCOP } from "@/lib/format";

export function CheckoutForm() {
  const { items, total, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState<PaymentMethodId>("nequi");
  const [notes, setNotes] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!items.length) return;
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    const chosen = submitter instanceof HTMLButtonElement ? submitter.value : "";
    const target =
      WHATSAPP_LINES.find((line) => line.phone === chosen) ?? WHATSAPP_LINES[0];
    const message = buildOrderMessage({
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      payment,
      notes: notes.trim(),
      items,
    });
    const url = whatsappLink(message, target.phone);
    fetch("/api/pedido", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        payment,
        notes: notes.trim(),
        items: items.map((item) => ({
          name: item.name,
          price: item.price,
          qty: item.qty,
        })),
      }),
      keepalive: true,
    }).catch(() => undefined);
    clear();
    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (!items.length) {
    return (
      <p className="rounded-2xl border border-white/10 bg-cx-panel/50 p-6 text-cx-muted">
        Tu carrito está vacío. Explora el{" "}
        <a href="/catalogo" className="text-cx-cyan hover:underline">
          catálogo
        </a>{" "}
        para agregar productos.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="space-y-3 rounded-2xl border border-white/10 bg-cx-panel/50 p-5">
        <h2 className="font-display text-lg text-white">Tu pedido</h2>
        <ul className="divide-y divide-white/5">
          {items.map((item) => (
            <li
              key={item.productId}
              className="flex items-start justify-between gap-3 py-3 text-sm"
            >
              <div>
                <p className="text-white">{item.name}</p>
                <p className="text-cx-muted">
                  {item.qty} × {formatCOP(item.price)}
                </p>
              </div>
              <p className="shrink-0 font-medium text-cx-cyan">
                {formatCOP(item.price * item.qty)}
              </p>
            </li>
          ))}
        </ul>
        <p className="flex justify-between border-t border-white/10 pt-3 font-display text-lg">
          <span>Total</span>
          <span className="text-cx-cyan">{formatCOP(total)}</span>
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-white/10 bg-cx-panel/50 p-5">
        <h2 className="font-display text-lg text-white">Datos y pago</h2>
        <label className="block text-sm">
          <span className="text-cx-muted">Nombre</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-cx-cyan"
            placeholder="Tu nombre"
          />
        </label>
        <label className="block text-sm">
          <span className="text-cx-muted">Teléfono</span>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-cx-cyan"
            placeholder="300..."
            inputMode="tel"
          />
        </label>
        <label className="block text-sm">
          <span className="text-cx-muted">Correo (opcional)</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-cx-cyan"
            placeholder="tucorreo@email.com"
            autoComplete="email"
          />
        </label>
        <label className="block text-sm">
          <span className="text-cx-muted">Dirección (opcional)</span>
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-cx-cyan"
            placeholder="Ciudad, barrio y dirección de entrega"
            autoComplete="street-address"
          />
        </label>
        <fieldset>
          <legend className="mb-2 text-sm text-cx-muted">Medio de pago</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {PAYMENT_METHODS.map((method) => (
              <label
                key={method.id}
                className={`cursor-pointer rounded-xl border px-3 py-3 text-sm transition ${
                  payment === method.id
                    ? "border-cx-cyan bg-cx-cyan/10"
                    : "border-white/10 hover:border-white/25"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  className="sr-only"
                  checked={payment === method.id}
                  onChange={() => setPayment(method.id)}
                />
                <span className="font-medium text-white">{method.label}</span>
                <span className="mt-0.5 block text-xs text-cx-muted">
                  {method.hint}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm">
          <span className="text-cx-muted">Notas (opcional)</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="mt-1 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 outline-none focus:border-cx-cyan"
            placeholder="Horario, referencias u otro detalle"
          />
        </label>
        <p className="rounded-xl border border-cx-purple/30 bg-cx-purple/10 px-3 py-3 text-xs leading-relaxed text-cx-muted">
          Elige cuál WhatsApp recibe el pedido. La tarjeta se cobra con link de
          pago. No manejamos contraentrega en efectivo.
        </p>
        <div className="grid gap-2">
          {WHATSAPP_LINES.map((line, index) => (
            <button
              key={line.phone}
              type="submit"
              value={line.phone}
              className={
                index === 0
                  ? "w-full rounded-xl bg-cx-cyan px-4 py-3 font-display text-sm font-semibold tracking-wide text-cx-bg transition hover:bg-white"
                  : "w-full rounded-xl border border-cx-cyan/50 bg-cx-cyan/10 px-4 py-3 font-display text-sm font-semibold tracking-wide text-cx-cyan transition hover:bg-cx-cyan hover:text-cx-bg"
              }
            >
              <span className="block">Enviar pedido a {line.handle}</span>
              <span className="mt-0.5 block text-xs font-medium">
                {formatPhone(line.phone)}
              </span>
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
