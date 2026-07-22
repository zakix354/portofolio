import Link from "next/link";
import { FolderKanban, Inbox, Star } from "lucide-react";
import { getMessages, getProjects } from "@/lib/db";
import { GlassCard } from "@/components/ui/GlassCard";

export default async function AdminDashboardPage() {
  const [projects, messages] = await Promise.all([getProjects(), getMessages()]);
  const unread = messages.filter((m) => !m.read).length;
  const featured = projects.filter((p) => p.featured).length;

  const stats = [
    { label: "Total Proyek", value: projects.length, icon: FolderKanban, href: "/admin/projects" },
    { label: "Proyek Unggulan", value: featured, icon: Star, href: "/admin/projects" },
    { label: "Pesan Belum Dibaca", value: unread, icon: Inbox, href: "/admin/messages" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-sky-950 dark:text-white">Dashboard</h1>
      <p className="mt-1 text-sm text-sky-800/70 dark:text-sky-100/60">
        Ringkasan aktivitas portofolio Anda.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link key={label} href={href}>
            <GlassCard className="flex items-center gap-4 p-5 hover:-translate-y-0.5 transition-transform">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600/90 text-white">
                <Icon size={20} />
              </span>
              <div>
                <p className="text-2xl font-bold text-sky-950 dark:text-white">{value}</p>
                <p className="text-xs text-sky-800/70 dark:text-sky-100/60">{label}</p>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="mb-3 font-display text-lg font-semibold text-sky-950 dark:text-white">
          Pesan Terbaru
        </h2>
        {messages.length === 0 ? (
          <p className="text-sm text-sky-800/60 dark:text-sky-100/50">Belum ada pesan masuk.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {messages.slice(0, 4).map((m) => (
              <GlassCard key={m.id} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-sky-950 dark:text-white">
                    {m.name} <span className="font-normal text-sky-800/60 dark:text-sky-100/50">— {m.email}</span>
                  </p>
                  <p className="truncate text-xs text-sky-800/70 dark:text-sky-100/60">{m.message}</p>
                </div>
                {!m.read && (
                  <span className="shrink-0 rounded-full bg-sky-500 px-2.5 py-1 text-[10px] font-semibold text-white">
                    Baru
                  </span>
                )}
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
