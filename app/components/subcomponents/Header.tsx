"use client";
import type { Dispatch, SetStateAction } from "react";
type Setter = Dispatch<SetStateAction<boolean>>;
type HeaderProps = { darkMode: boolean; setDarkMode: Setter; setCartOpen: Setter; mobileMenuOpen: boolean; setMobileMenuOpen: Setter };

export function Header({ darkMode, setDarkMode, setCartOpen, mobileMenuOpen, setMobileMenuOpen }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--line)] bg-[color:var(--paper)]/95 backdrop-blur-sm">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 lg:px-10">
          <a
            href="#inicio"
            className="font-[family-name:var(--font-display)] text-3xl leading-none text-[color:var(--ink)] md:text-4xl"
          >
            La Casa Sumergida
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-[color:var(--ink-soft)] md:flex">
            <a className="nav-link" href="#inicio">
              Inicio
            </a>
            <a className="nav-link" href="#sinopsis">
              El Libro
            </a>
            <a className="nav-link" href="#autora">
              Autora
            </a>
            <a className="nav-link" href="#galeria">
              Galería
            </a>
            <a className="nav-link" href="#comprar">
              Comprar
            </a>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden items-center gap-2 md:flex">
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

            <button
              className="icon-button"
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label="Cambiar modo de color"
            >
              {darkMode ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                  <path
                    fill="currentColor"
                    d="M6.8 4.6 5.4 3.2 3.2 5.4l1.4 1.4 2.2-2.2zm10.4 0 2.2 2.2 1.4-1.4-2.2-2.2-1.4 1.4M12 5a1 1 0 0 0 1-1V2h-2v2a1 1 0 0 0 1 1m0 14a1 1 0 0 0-1 1v2h2v-2a1 1 0 0 0-1-1m7-8a1 1 0 0 0 1 1h2v-2h-2a1 1 0 0 0-1 1m-14 0a1 1 0 0 0-1-1H2v2h2a1 1 0 0 0 1-1m1.8 6.4-2.2 2.2 1.4 1.4 2.2-2.2-1.4-1.4m10.4 0-1.4 1.4 2.2 2.2 1.4-1.4-2.2-2.2M12 7a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7"
                  />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                  <path fill="currentColor" d="M21 14.5A8.5 8.5 0 1 1 9.5 3a7.5 7.5 0 1 0 11.5 11.5z" />
                </svg>
              )}
            </button>

            <button className="cart-button" type="button" onClick={() => setCartOpen((prev) => !prev)}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4">
                <path
                  fill="currentColor"
                  d="M7 4H5L4 6H2v2h2l3.6 7.6-1.35 2.4A1 1 0 0 0 7.12 20H20v-2H8.42l.9-1.6H16a2 2 0 0 0 1.8-1.1L21 9a1 1 0 0 0-.9-1.45H6.2L7 4m1 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4m9 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4"
                />
              </svg>
              <span className="hidden md:inline">Carrito</span>
              <span className="cart-badge">1</span>
            </button>

            <button
              className="icon-button md:hidden"
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Abrir menú"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5">
                <path
                  fill="currentColor"
                  d="M4 7h16v2H4V7m0 4h16v2H4v-2m0 4h16v2H4v-2z"
                />
              </svg>
            </button>
          </div>
        </nav>
      </header>
  );
}
