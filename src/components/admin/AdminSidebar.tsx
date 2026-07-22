"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderKanban, Inbox, LogOut, Home } from "lucide-react";
import { clsx } from "clsx";

const NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Proyek", icon: FolderKanban },
  { href: "/admin/messages", label: "Inbox Pesan", icon: Inbox },
];

export function AdminSidebar({ email }: { email: string }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex h-full w-full flex-col gap-6 rounded-2xl border border-white/50 bg-white/40 p-5 backdrop-blur-md dark:border-white/10 dark:bg-white/5 md:w-64">
      <div>
        <p className="font-display text-lg font-bold text-sky-950 dark:text-white">
          langit<span className="text-sky-500">.dev</span>
        </p>
        <p className="mt-0.5 truncate text-xs text-sky-800/60 dark:text-sky-100/50">{email}</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              pathname === href
                ? "bg-sky-600 text-white shadow"
                : "text-sky-900/80 hover:bg-white/50 dark:text-sky-100/80 dark:hover:bg-white/10"
            )}
          >
            <Icon size={17} /> {label}
          </Link>
        ))}
      </nav>

      <div className="flex flex-col gap-1 border-t border-white/40 pt-3 dark:border-white/10">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sky-900/80 hover:bg-white/50 dark:text-sky-100/80 dark:hover:bg-white/10"
        >
          <Home size={17} /> Lihat Situs
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-rose-600 hover:bg-rose-50/60 dark:text-rose-400 dark:hover:bg-white/10"
        >
          <LogOut size={17} /> Keluar
        </button>
      </div>
    </aside>
  );
}
