"use client";

import { Header, MobileMenu, Hero, Synopsis, Author, Gallery, Purchase, Cart, Footer } from "./components/sections";
import { ClickButterflies } from "./components/subcomponents/ButterflyMagic";
import { LaunchCountdown } from "./components/subcomponents/LaunchCountdown";
import { useEffect, useState } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("larea-dark-mode");
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    // Defer client-only preference loading until after hydration.
    const timer = window.setTimeout(() => {
      setDarkMode(stored !== null ? stored === "true" : Boolean(prefersDark));
      setThemeReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.classList.toggle("dark", darkMode);
    window.localStorage.setItem("larea-dark-mode", String(darkMode));
  }, [darkMode, themeReady]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="relative min-h-screen bg-[color:var(--paper)] text-[color:var(--ink)]">
      <div className="pointer-events-none absolute inset-0 editorial-bg" aria-hidden="true" />

      <ClickButterflies />
      <LaunchCountdown darkMode={darkMode} />
      <Header darkMode={darkMode} setDarkMode={setDarkMode} setCartOpen={setCartOpen} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <MobileMenu mobileMenuOpen={mobileMenuOpen} closeMobileMenu={closeMobileMenu} />

      <main className="relative z-10">
        <Hero darkMode={darkMode} setCartOpen={setCartOpen} />

        <Synopsis />

        <Author />

        <Gallery />

        <Purchase setCartOpen={setCartOpen} />
      </main>

      <Cart cartOpen={cartOpen} setCartOpen={setCartOpen} />
      <Footer />
    </div>
  );
}
