import { GlassCard } from "@/components/ui/GlassCard";
import { Badge } from "@/components/ui/Badge";

const SKILLS = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "REST API",
  "Git & CI/CD",
];

export function About() {
  return (
    <section id="about" className="mx-auto mt-24 w-[92%] max-w-5xl scroll-mt-24">
      <GlassCard className="grid gap-8 p-8 md:grid-cols-[1fr_1.4fr] md:p-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-300">
            Tentang Saya
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-sky-950 dark:text-white sm:text-3xl">
            Fullstack Developer &amp; Perancang Antarmuka
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-sm leading-relaxed text-sky-900/80 dark:text-sky-100/80 sm:text-base">
            Saya membangun aplikasi web dari ujung ke ujung — mulai dari
            arsitektur backend, desain API, hingga antarmuka yang halus dan
            responsif. Fokus saya adalah performa, kejelasan kode, dan
            pengalaman pengguna yang terasa alami di semua perangkat.
          </p>

          <div className="flex flex-wrap gap-2">
            {SKILLS.map((skill) => (
              <Badge key={skill} label={skill} />
            ))}
          </div>
        </div>
      </GlassCard>
    </section>
  );
}
