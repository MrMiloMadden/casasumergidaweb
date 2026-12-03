"use client";

import { useEffect, useState } from "react";

const LAUNCH_TIME = Date.parse("2026-12-06T12:00:00-05:00");

export function LaunchCountdown({ darkMode }: { darkMode: boolean }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const seconds = Math.max(0, Math.ceil((LAUNCH_TIME - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) timer = setTimeout(update, 1000);
    };

    timer = setTimeout(update, 0);
    return () => clearTimeout(timer);
  }, []);

  const hours = remaining === null ? 0 : Math.floor(remaining / 3600);
  const minutes = remaining === null ? 0 : Math.floor((remaining % 3600) / 60);
  const seconds = remaining === null ? 0 : remaining % 60;

  return (
    <div className={`relative z-10 px-5 py-5 text-center shadow-lg sm:py-6 ${darkMode ? "bg-orange-500 text-violet-950" : "bg-violet-900 text-white"}`}>
      <p className="mx-auto max-w-5xl text-xl font-bold leading-snug sm:text-2xl md:text-3xl">
        {remaining === null
          ? "🎉 Lanzamiento: 6 de diciembre de 2026, 12:00 p. m. (Bogotá) ✨"
          : remaining === 0
            ? "🎉 ¡El libro ya está disponible! ✨"
            : `🎉 ¡Faltan ${hours} horas, ${minutes} minutos y ${seconds} segundos para el lanzamiento! ✨`}
      </p>
    </div>
  );
}
