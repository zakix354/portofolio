import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  // Halaman login sengaja tidak memakai layout ini (lihat src/app/admin/login/page.tsx
  // yang me-render <main> sendiri secara mandiri). Middleware sudah menjaga
  // /admin/* selain /admin/login, jadi di sini kita hanya perlu berjaga-jaga.
  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-sky-day px-4 py-6 dark:bg-sky-night sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row">
        <AdminSidebar email={session.email} />
        <main className="flex-1 rounded-2xl border border-white/50 bg-white/30 p-5 backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
