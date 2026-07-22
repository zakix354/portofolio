"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement).value;

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Login gagal.");
      }

      const next = searchParams.get("next") || "/admin/dashboard";
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login gagal.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/50 bg-white/60 px-4 py-2.5 text-sm text-sky-950 outline-none backdrop-blur-md transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/50 dark:border-white/10 dark:bg-white/5 dark:text-white";

  return (
    <GlassCard className="w-full max-w-sm p-8">
      <div className="mb-6 flex flex-col items-center gap-2 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-600 text-white">
          <Lock size={18} />
        </span>
        <h1 className="font-display text-xl font-bold text-sky-950 dark:text-white">
          Admin Login
        </h1>
        <p className="text-xs text-sky-800/70 dark:text-sky-100/60">
          Masuk untuk mengelola portofolio
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-sky-800 dark:text-sky-200">
            Email
          </label>
          <input id="email" name="email" type="email" required className={inputClass} placeholder="admin@example.com" />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-xs font-medium text-sky-800 dark:text-sky-200">
            Password
          </label>
          <input id="password" name="password" type="password" required className={inputClass} placeholder="••••••••" />
        </div>

        {error && <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:opacity-60"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : null}
          Masuk
        </button>
      </form>
    </GlassCard>
  );
}

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-sky-day px-6 dark:bg-sky-night">
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </main>
  );
}
