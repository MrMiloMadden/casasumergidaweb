"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { book, whatsappNumber, whatsappUrl } from "../../content";
import { formatCOP, shippingRates } from "../../shipping";
import { Cart } from "./Cart";

const storageKey = "casa-sumergida-checkout-v1";
type Details = { name: string; phone: string; city: string; address: string; area: string };
const emptyDetails: Details = { name: "", phone: "", city: "", address: "", area: "" };
const inputClass = "mt-1 w-full rounded-lg border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-2 text-[color:var(--ink)]";

export function Purchase() {
  const [quantity, setQuantity] = useState(0);
  const [details, setDetails] = useState<Details>(emptyDetails);
  const [ready, setReady] = useState(false);
  const [payment, setPayment] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
        if (saved && typeof saved === "object") {
          if (Number.isInteger(saved.quantity) && saved.quantity >= 0 && saved.quantity <= 99) setQuantity(saved.quantity);
          if (saved.details && typeof saved.details === "object") {
            setDetails(Object.fromEntries(Object.keys(emptyDetails).map((key) => [key, typeof saved.details[key] === "string" ? saved.details[key] : ""])) as Details);
          }
        }
      } catch { /* Storage is optional. */ }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(storageKey, JSON.stringify({ quantity, details })); } catch { /* Continue without persistence. */ }
  }, [quantity, details, ready]);

  const update = (field: keyof Details, value: string) => { setDetails((old) => ({ ...old, [field]: value })); setPayment(false); };
  const changeQuantity = (value: number) => { setQuantity(value); setPayment(false); };
  const shipping = Object.hasOwn(shippingRates, details.city) && details.area === "urbana" ? shippingRates[details.city] : undefined;
  const total = book.price * quantity + (shipping ?? 0);
  const whatsappReady = /^\d{10,15}$/.test(whatsappNumber);
  const valid = quantity > 0 && details.name.trim().length > 0 && /^\+?[\d\s()-]{7,20}$/.test(details.phone.trim()) && details.phone.replace(/\D/g, "").length >= 7 && details.address.trim().length > 0 && shipping !== undefined;
  const message = `Hola, Larea. Te comparto mi pedido y el comprobante de pago.\n\nLibro: ${book.title} × ${quantity}\nSubtotal: ${formatCOP(book.price * quantity)}\nEnvío: ${formatCOP(shipping ?? 0)}\nTotal: ${formatCOP(total)}\n\nNombre: ${details.name.trim()}\nTeléfono: ${details.phone.trim()}\nCiudad: ${details.city}\nDirección: ${details.address.trim()}`;
  const orderUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section id="comprar" className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 pb-24 md:px-8 lg:px-10">
      <h2 className="section-title">Consigue el Libro</h2>
      <div className="mx-auto mt-6 max-w-4xl rounded-[24px] border border-[color:var(--line)] bg-[color:var(--surface)] p-6 md:p-10">
        <p className="text-center font-[family-name:var(--font-display)] text-5xl text-[color:var(--brand)] md:text-7xl">La Casa Sumergida</p>
        <p className="mt-2 text-center text-3xl italic text-[color:var(--gold)]">por {book.author}</p>
        <div className="mt-8"><Cart quantity={quantity} onQuantityChange={changeQuantity} /></div>
        {quantity > 0 && <form className="mt-6 space-y-4" onSubmit={(event) => { event.preventDefault(); if (valid) setPayment(true); }}>
          <h3 className="font-[family-name:var(--font-display)] text-3xl">Datos de entrega</h3>
          <p>Completa tus datos para calcular el envío. Todos los campos son obligatorios.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>Nombre completo<input className={inputClass} required pattern=".*\S.*" title="Escribe tu nombre" maxLength={100} autoComplete="name" value={details.name} onChange={(e) => update("name", e.target.value)} /></label>
            <label>Teléfono<input className={inputClass} required type="tel" pattern="\+?[0-9\s()\-]{7,20}" title="Escribe un teléfono válido" autoComplete="tel" value={details.phone} onChange={(e) => update("phone", e.target.value)} /></label>
            <label>Ciudad<select className={inputClass} required value={details.city} onChange={(e) => update("city", e.target.value)}><option value="">Selecciona una ciudad</option>{Object.keys(shippingRates).map((city) => <option key={city} value={city}>{city}</option>)}<option value="otra">Otra ciudad</option></select></label>
            <label>Zona de entrega<select className={inputClass} required value={details.area} onChange={(e) => update("area", e.target.value)}><option value="">Selecciona una zona</option><option value="urbana">Urbana</option><option value="rural">Rural o vereda</option></select></label>
          </div>
          <label className="block">Dirección de entrega<input className={inputClass} required pattern=".*\S.*" title="Escribe tu dirección" maxLength={200} autoComplete="street-address" value={details.address} onChange={(e) => update("address", e.target.value)} /></label>
          {(details.city === "otra" || details.area === "rural") && <p role="status">Para este destino consulta el costo de envío antes de pagar. {whatsappUrl && <a className="font-semibold underline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a>}</p>}
          {shipping !== undefined && <div className="rounded-xl bg-[color:var(--paper)] p-4" aria-live="polite"><p>Subtotal: {formatCOP(book.price * quantity)}</p><p>Envío: {formatCOP(shipping)}</p><p className="mt-2 text-xl font-bold">Total: {formatCOP(total)} COP</p></div>}
          <button disabled={shipping === undefined || !whatsappReady} className="rounded-full bg-[color:var(--brand)] px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50" type="submit">Continuar al pago</button>
          {!whatsappReady && <p role="status">Los pedidos por WhatsApp aún no están disponibles. Inténtalo más tarde.</p>}
        </form>}
        {payment && valid && <div className="mt-8 rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)] p-5" aria-live="polite">
          <h3 className="font-[family-name:var(--font-display)] text-3xl">Paga y envía tu pedido</h3>
          <p className="mt-2">Paga <strong>{formatCOP(total)} COP</strong> con el QR. Comprueba el destinatario y, si Nequi te pide el valor, escríbelo manualmente.</p>
          <Image src="/qr.jpg" alt="Código QR de pago Bre-B y Nequi" width={626} height={1280} className="mx-auto mt-4 h-auto w-full max-w-xs rounded-lg" />
          <a href="/qr.jpg" download="qr-pago.jpg" className="mt-3 block text-center font-semibold underline">Guardar QR para abrirlo en Nequi</a>
          <p className="mt-4">Después de pagar, vuelve aquí, abre WhatsApp y envía el mensaje preparado. Adjunta el comprobante. Larea confirmará el pago antes del envío.</p>
          <a className="mt-4 inline-block rounded-full bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800" href={orderUrl} target="_blank" rel="noopener noreferrer">Ya pagué: enviar pedido por WhatsApp</a>
        </div>}
      </div>
    </section>
  );
}
