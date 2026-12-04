"use client";
import Image from "next/image";
import type { Dispatch, SetStateAction } from "react";
type Setter = Dispatch<SetStateAction<boolean>>;
import { book } from "../../content";
type CartProps = { cartOpen: boolean; setCartOpen: Setter };

export function Cart({ cartOpen, setCartOpen }: CartProps) {
  return (
    <aside
        aria-label="Carrito de compras"
        className={`fixed z-50 w-full border-t border-[color:var(--line)] bg-[color:var(--surface)] p-4 shadow-2xl transition duration-300 md:bottom-6 md:right-6 md:w-[360px] md:rounded-[18px] md:border md:p-5 ${
          cartOpen
            ? "bottom-0 translate-y-0 opacity-100"
            : "pointer-events-none -bottom-6 translate-y-full opacity-0 md:translate-y-6"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="font-[family-name:var(--font-display)] text-2xl text-[color:var(--brand)]">Carrito</p>
          <button className="icon-button" type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar carrito">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
              <path fill="currentColor" d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7l-1.4-1.4L9.2 12 2.9 5.7l1.4-1.4 6.3 6.3 6.3-6.3 1.4 1.4z" />
            </svg>
          </button>
        </div>
        <p className="mt-1 text-sm text-[color:var(--ink-soft)]">1 artículo</p>
        <div className="mt-4 flex gap-4">
          <Image src="/libro_nuevo.jpg" alt="Libro La Casa Sumergida" width={90} height={120} className="h-24 w-20 rounded-[10px] object-cover" />
          <div className="flex-1">
            <p className="text-base font-semibold text-[color:var(--ink)]">{book.title}</p>
            <p className="text-sm text-[color:var(--ink-soft)]">Tapa blanda · Cantidad 1</p>
            <p className="mt-2 text-base font-semibold text-[color:var(--ink)]">{book.price}</p>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-[color:var(--line)] pt-4">
          <span className="text-sm text-[color:var(--ink-soft)]">Subtotal</span>
          <span className="text-lg font-semibold">{book.price}</span>
        </div>
        <button
          className="mt-4 w-full rounded-full bg-[color:var(--brand)] px-4 py-3 text-sm font-semibold text-white transition hover:brightness-105"
          type="button"
        >
          Finalizar compra
        </button>
      </aside>
  );
}
