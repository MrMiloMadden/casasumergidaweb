"use client";
type MenuProps = { mobileMenuOpen: boolean; closeMobileMenu: () => void };

export function MobileMenu({ mobileMenuOpen, closeMobileMenu }: MenuProps) {
  return (
    <div
        className={`fixed inset-0 z-50 md:hidden ${mobileMenuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!mobileMenuOpen}
      >
        <button
          className={`absolute inset-0 bg-black/40 transition ${mobileMenuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={closeMobileMenu}
          aria-label="Cerrar menú"
          type="button"
        />
        <div
          id="mobile-menu"
          className={`absolute right-0 top-0 h-full w-72 border-l border-[color:var(--line)] bg-[color:var(--paper)] p-6 transition duration-300 ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-8 flex items-center justify-between">
            <p className="font-[family-name:var(--font-display)] text-2xl">Menú</p>
            <button className="icon-button" type="button" onClick={closeMobileMenu} aria-label="Cerrar menú">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                <path fill="currentColor" d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7l-1.4-1.4L9.2 12 2.9 5.7l1.4-1.4 6.3 6.3 6.3-6.3 1.4 1.4z" />
              </svg>
            </button>
          </div>
          <div className="flex flex-col gap-5 text-lg text-[color:var(--ink-soft)]">
            <a href="#inicio" onClick={closeMobileMenu}>
              Inicio
            </a>
            <a href="#sinopsis" onClick={closeMobileMenu}>
              El Libro
            </a>
            <a href="#autora" onClick={closeMobileMenu}>
              Autora
            </a>
            <a href="#galeria" onClick={closeMobileMenu}>
              Galería
            </a>
            <a href="#comprar" onClick={closeMobileMenu}>
              Comprar
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <a
              className="social-button"
              href="https://www.instagram.com/watercolorsofmidnight?igsh=MWJ5M2k0MGFnc2Q2Zw=="
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  fill="currentColor"
                  d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm6-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"
                />
              </svg>
            </a>
            <a
              className="social-button"
              href="https://www.tiktok.com/@larea.art?_r=1&_t=ZS-94Ipv27kD5g"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  fill="currentColor"
                  d="M16.5 2c.4 2.2 2 3.9 4.1 4.3v3.3c-1.8.1-3.5-.5-4.9-1.6v6.1a6 6 0 1 1-5.4-5.9v3.4a2.6 2.6 0 1 0 2.4 2.6V2h3.8z"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
  );
}
