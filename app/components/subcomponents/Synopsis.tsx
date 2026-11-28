import { book } from "../../content";

export function Synopsis() {
  return (
    <section id="sinopsis" className="mx-auto w-full max-w-5xl px-5 pb-20 md:px-8 lg:px-10">
          <h2 className="section-title">Sobre el Libro</h2>
          <p className="section-ornament" aria-hidden="true">
            ─── ✦ ───
          </p>

          <div className="space-y-7 text-xl leading-relaxed text-[color:var(--ink-soft)]">
            <p>
              <span className="float-left mr-2 font-[family-name:var(--font-display)] text-7xl leading-[0.9] text-[color:var(--gold)]">
                U
              </span>
              n viaje onírico a través de acuarelas delicadas que exploran los espacios íntimos del alma. La Casa
              Sumergida es una colección de ilustraciones y reflexiones que invitan al lector a sumergirse en un mundo
              donde lo botánico y lo emocional se entrelazan en una danza de colores suaves y formas orgánicas.
            </p>
            <p>
              Cada ilustración en <em className="font-[family-name:var(--font-display)]">{book.title}</em> es una
              ventana a un mundo donde las hojas de monstera se entrelazan con constelaciones, donde las flores flotan
              en espacios acuáticos imaginarios y donde los colores suaves de la acuarela dan vida a emociones que las
              palabras apenas pueden capturar.
            </p>
            <p>
              Este libro invita a sumergirse, literal y metafóricamente, en las profundidades del alma, explorando
              temas de introspección, feminidad y la conexión íntima entre la naturaleza y nuestro mundo interior.
            </p>
          </div>

          <div className="mt-12 rounded-[24px] border border-[color:var(--line)] bg-[color:var(--surface)] p-8">
            <h3 className="text-center font-[family-name:var(--font-display)] text-5xl text-[color:var(--brand)]">
              Temas Principales
            </h3>
            <ul className="mt-8 grid gap-4 text-lg text-[color:var(--ink-soft)] sm:grid-cols-2">
              {book.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--gold)]" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </section>
  );
}
