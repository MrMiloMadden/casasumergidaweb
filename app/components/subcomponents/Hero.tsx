"use client";
import Image from "next/image";
import { EntranceButterflies } from "./ButterflyMagic";
import { book } from "../../content";
export function Hero() {
  return (
    <section
          id="inicio"
          className="relative mx-auto grid w-full max-w-6xl gap-10 px-5 pb-20 pt-12 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-10 lg:pt-16"
        >
          <EntranceButterflies />
          <div className="order-2 lg:order-1">
            <h1 className="font-[family-name:var(--font-display)] text-6xl leading-[0.95] text-[color:var(--ink)] sm:text-7xl md:text-8xl">
              La Casa
              <br />
              Sumergida
            </h1>
            <p className="mt-4 text-3xl italic text-[color:var(--brand)] md:text-4xl">por {book.author}</p>
            <p className="mt-7 max-w-xl text-xl leading-relaxed text-[color:var(--ink-soft)]">
              Un viaje onírico a través de acuarelas delicadas que exploran los espacios íntimos del alma. La Casa
              Sumergida es una colección de ilustraciones y reflexiones que invitan al lector a sumergirse en un mundo
              donde lo botánico y lo emocional se entrelazan en una danza de colores suaves y formas orgánicas.
            </p>
            <div className="mt-7">
              <a href="#comprar" className="hidden rounded-full bg-[#2f7d95] dark:bg-orange-500 px-7 py-3 text-base font-semibold text-white dark:text-violet-950 transition hover:bg-[#24677b] dark:hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)] md:inline-flex">Comprar el libro</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {book.topics.map((topic) => (
                <span key={topic} className="rounded-full border border-[color:var(--line)] bg-[color:var(--chip)] px-4 py-2 text-sm text-[color:var(--brand)]">
                  {topic}
                </span>
              ))}
            </div>
          </div>
          <div className="order-1 mx-auto w-full max-w-md lg:order-2">
            <div className="rounded-[24px] border border-[color:var(--line)] bg-[color:var(--surface)] p-5 shadow-[0_20px_40px_rgba(25,35,45,0.08)]">
              <Image
                src="/libro_nuevo.jpg"
                alt="Portada del libro La Casa Sumergida"
                width={560}
                height={760}
                className="h-auto w-full rounded-[14px] object-cover"
                priority
              />
            </div>
            <a href="#comprar" className="mt-6 block w-full rounded-full bg-[#2f7d95] dark:bg-orange-500 px-7 py-3 text-center text-base font-semibold text-white dark:text-violet-950 transition hover:bg-[#24677b] dark:hover:bg-orange-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ink)] md:hidden">Comprar el libro</a>
          </div>
        </section>
  );
}
