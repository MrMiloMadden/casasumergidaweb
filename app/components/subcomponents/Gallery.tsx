import Image from "next/image";
import { book, galleryItems } from "../../content";

export function Gallery() {
  return (
    <section id="galeria" className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8 lg:px-10">
          <h2 className="section-title">Galería de Ilustraciones</h2>
          <p className="section-ornament" aria-hidden="true">
            ─── ✦ ───
          </p>
          <p className="mx-auto max-w-3xl text-center text-xl leading-relaxed text-[color:var(--ink-soft)]">
            Explora algunas de las ilustraciones que encontrarás en <em className="font-[family-name:var(--font-display)]">{book.title}</em>, donde cada acuarela cuenta su propia historia visual.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item) => (
              <figure key={item.src} className="rounded-[20px] border border-[color:var(--line)] bg-[color:var(--surface)] p-3">
                <Image src={item.src} alt={item.alt} width={480} height={640} className="h-[390px] w-full rounded-[12px] object-cover" />
                <figcaption className="pt-3 text-center font-[family-name:var(--font-display)] text-3xl italic text-[color:var(--brand)]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
  );
}
