import Image from "next/image";
import { book } from "../../content";

export function Author() {
  return (
    <section id="autora" className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8 lg:px-10">
          <h2 className="section-title">Sobre la Autora</h2>
          <p className="section-ornament" aria-hidden="true">
            ─── ✦ ───
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] p-3">
              <Image
                src="/5.jpeg"
                alt="Retrato de Larea Vanegas"
                width={620}
                height={800}
                className="h-auto w-full rounded-[14px] object-cover"
              />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-6xl leading-none text-[color:var(--brand)] md:text-7xl">
                {book.author}
              </h3>
              <p className="mt-4 text-3xl italic text-[color:var(--gold)]">Artista visual contemporánea</p>
              <p className="mt-7 text-xl leading-relaxed text-[color:var(--ink-soft)]">
                Artista visual y autora, Larea Vanegas crea mundos de acuarela donde la naturaleza y la emoción
                convergen. Su trabajo ha sido descrito como poesía visual que captura la delicadeza de los momentos
                introspectivos y la fuerza silenciosa de lo femenino.
              </p>
              <p className="mt-8 border-t border-[color:var(--line)] pt-6 font-[family-name:var(--font-display)] text-3xl italic text-[color:var(--ink-soft)]">
                &quot;El arte es el lenguaje del alma cuando las palabras no son suficientes.&quot;
              </p>
            </div>
          </div>
        </section>
  );
}
