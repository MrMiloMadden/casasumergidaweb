"use client";
import type { Dispatch, SetStateAction } from "react";
type Setter = Dispatch<SetStateAction<boolean>>;
import { book } from "../../content";
type CartActionProps = { setCartOpen: Setter };

export function Purchase({ setCartOpen }: CartActionProps) {
  return (
    <section id="comprar" className="mx-auto w-full max-w-6xl px-5 pb-24 md:px-8 lg:px-10">
          <h2 className="section-title">Consigue el Libro</h2>
          <div className="mx-auto mt-6 max-w-4xl rounded-[24px] border border-[color:var(--line)] bg-[color:var(--surface)] p-6 md:p-10">
            <p className="text-center font-[family-name:var(--font-display)] text-6xl text-[color:var(--brand)] md:text-7xl">
              La Casa Sumergida
            </p>
            <p className="mt-2 text-center text-3xl italic text-[color:var(--gold)]">por {book.author}</p>

            <div className="mt-8 rounded-[16px] border border-dashed border-[color:var(--line)] bg-[color:var(--paper)] px-5 py-8 text-center">
              <p className="text-3xl text-[color:var(--ink-soft)]">Pronto disponible para compra</p>
              <p className="mt-2 text-lg text-[color:var(--ink-soft)]/85">
                La funcionalidad de carrito de compras estará disponible próximamente.
              </p>
            </div>

            <div className="mt-8 text-center">
              <p className="text-xl text-[color:var(--ink-soft)]">Por consultas o pedidos anticipados:</p>
              <button
                className="mt-4 rounded-full border-2 border-[color:var(--gold)] px-8 py-3 text-lg font-semibold text-[color:var(--gold)] transition hover:bg-[color:var(--gold)] hover:text-[color:var(--paper)]"
                type="button"
                onClick={() => setCartOpen(true)}
              >
                Contáctanos
              </button>
            </div>

            <div className="mt-10 grid gap-4 border-t border-[color:var(--line)] pt-8 text-[color:var(--ink-soft)] sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-[color:var(--brand)]/80">Formato</p>
                <p className="mt-1 text-xl font-semibold text-[color:var(--ink)]">Tapa blanda</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-[color:var(--brand)]/80">Páginas</p>
                <p className="mt-1 text-xl font-semibold text-[color:var(--ink)]">120 ilustradas</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-[color:var(--brand)]/80">Idioma</p>
                <p className="mt-1 text-xl font-semibold text-[color:var(--ink)]">Español</p>
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-[color:var(--brand)]/80">Precio estimado</p>
                <p className="mt-1 text-xl font-semibold text-[color:var(--ink)]">{book.price}</p>
              </div>
            </div>
          </div>
        </section>
  );
}
