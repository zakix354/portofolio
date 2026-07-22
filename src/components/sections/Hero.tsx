import { ArrowDown } from "lucide-react";

function Cloud({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 200 80"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M40 60c-15 0-27-11-27-25S25 10 40 10c3 0 6 .5 8.5 1.5C53 4 62 0 72 0c17 0 31 12 34 28 12 2 21 12 21 24 0 14-12 25-27 25H40z" />
    </svg>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      {/* Awan berjalan / bintang berkedip, murni dekoratif */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Cloud className="absolute top-16 left-[-10%] h-16 w-40 text-white/70 animate-drift dark:hidden" />
        <Cloud className="absolute top-40 h-12 w-32 text-white/60 animate-drift-slow dark:hidden" />
        <Cloud className="absolute top-8 right-[-15%] h-20 w-48 text-white/50 animate-drift dark:hidden" />

        <div className="hidden dark:block">
          {[...Array(30)].map((_, i) => (
            <span
              key={i}
              className="absolute block h-[2px] w-[2px] rounded-full bg-white animate-twinkle"
              style={{
                top: `${(i * 37) % 90}%`,
                left: `${(i * 53) % 95}%`,
                animationDelay: `${(i % 6) * 0.5}s`,
              }}
            />
          ))}
        </div>
      </div>

      <p className="relative rounded-full border border-white/50 bg-white/40 px-4 py-1.5 text-xs font-medium text-sky-800 backdrop-blur-md dark:border-white/10 dark:bg-white/10 dark:text-sky-100 animate-float">
        Tersedia untuk proyek baru — 2026
      </p>

      <h1 className="relative mt-6 max-w-3xl font-display text-4xl font-bold leading-tight text-sky-950 sm:text-5xl md:text-6xl dark:text-white">
        Membangun produk digital
        <br className="hidden sm:block" /> secerah langit pagi.
      </h1>

      <p className="relative mt-6 max-w-xl text-base text-sky-900/80 sm:text-lg dark:text-sky-100/80">
        Halo, saya seorang Fullstack Developer yang merancang dan membangun
        pengalaman web yang cepat, rapi, dan menyenangkan digunakan.
      </p>

      <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href="#projects"
          className="rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-glass transition-transform hover:-translate-y-0.5 hover:bg-sky-500"
        >
          Lihat Proyek
        </a>
        <a
          href="#contact"
          className="rounded-full border border-white/60 bg-white/40 px-6 py-3 text-sm font-semibold text-sky-900 backdrop-blur-md transition-transform hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white"
        >
          Hubungi Saya
        </a>
      </div>

      <a
        href="#about"
        aria-label="Gulir ke bawah"
        className="relative mt-14 text-sky-700/70 animate-float dark:text-sky-200/60"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
