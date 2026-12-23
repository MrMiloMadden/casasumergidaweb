import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Un regalo para ti | La Casa Sumergida",
  robots: { index: false, follow: false },
};

export default function BonoPage() {
  return (
    <main className="editorial-bg flex min-h-screen items-center justify-center px-5 py-10 sm:px-8 sm:py-16">
      <div className="w-full max-w-2xl rounded-sm border-4 border-[#c9ab5a] bg-[#f8f3e8] p-2 shadow-[0_20px_70px_rgba(47,63,78,0.14),inset_0_0_0_1px_#e8d8a8] sm:p-4">
        <Image
          src="/bono.jpg"
          alt="Bono de regalo de La Casa Sumergida"
          width={1030}
          height={1481}
          priority
          sizes="(max-width: 672px) 100vw, 672px"
          className="h-auto w-full"
        />
      </div>
    </main>
  );
}
