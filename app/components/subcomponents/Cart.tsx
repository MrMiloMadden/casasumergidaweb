"use client";

import Image from "next/image";
import { book } from "../../content";
import { formatCOP } from "../../shipping";

type CartProps = { quantity: number; onQuantityChange: (quantity: number) => void };

export function Cart({ quantity, onQuantityChange }: CartProps) {
  return (
    <div aria-label="Carrito de compras" className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--paper)] p-5">
      <h3 className="font-[family-name:var(--font-display)] text-3xl text-[color:var(--brand)]">Tu carrito</h3>
      {quantity === 0 ? (
        <div className="mt-4"><p>Tu carrito está vacío.</p><button type="button" onClick={() => onQuantityChange(1)} className="mt-3 rounded-full bg-[color:var(--brand)] px-5 py-2 text-white">Agregar libro</button></div>
      ) : (
        <>
          <div className="mt-4 flex gap-4">
            <Image src="/libro_nuevo.jpg" alt="Portada de La Casa Sumergida" width={80} height={108} className="h-28 w-20 rounded-lg object-cover" />
            <div className="flex-1"><p className="font-semibold">{book.title}</p><p>{formatCOP(book.price)} por ejemplar</p>
              <label className="mt-2 flex items-center gap-2">Cantidad <input type="number" min="1" max="99" value={quantity} onChange={(event) => { const n = event.currentTarget.valueAsNumber; if (Number.isInteger(n) && n >= 1 && n <= 99) onQuantityChange(n); }} className="w-20 rounded border border-[color:var(--line)] bg-[color:var(--surface)] p-1" /></label>
              <button type="button" onClick={() => onQuantityChange(0)} className="mt-2 underline">Eliminar</button>
            </div>
          </div>
          <p className="mt-4 border-t border-[color:var(--line)] pt-4 font-semibold">Subtotal: {formatCOP(book.price * quantity)}</p>
        </>
      )}
    </div>
  );
}
