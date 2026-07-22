"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

type Status = "idle" | "loading" | "success" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Gagal mengirim pesan.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/50 bg-white/50 px-4 py-2.5 text-sm text-sky-950 placeholder:text-sky-900/40 outline-none backdrop-blur-md transition focus:border-sky-400 focus:ring-2 focus:ring-sky-300/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-sky-100/30";

  return (
    <section id="contact" className="mx-auto mt-24 w-[92%] max-w-3xl scroll-mt-24">
      <div className="mb-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-300">
          Kontak
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-sky-950 dark:text-white sm:text-3xl">
          Mari Berdiskusi
        </h2>
      </div>

      <GlassCard className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-sky-800 dark:text-sky-200">
                Nama
              </label>
              <input id="name" name="name" required maxLength={100} className={inputClass} placeholder="Nama Anda" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-sky-800 dark:text-sky-200">
                Email
              </label>
              <input id="email" name="email" type="email" required maxLength={150} className={inputClass} placeholder="email@contoh.com" />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-sky-800 dark:text-sky-200">
              Pesan
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={2000}
              rows={5}
              className={inputClass}
              placeholder="Ceritakan tentang proyek Anda..."
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Mengirim...
              </>
            ) : (
              <>
                <Send size={16} /> Kirim Pesan
              </>
            )}
          </button>

          {status === "success" && (
            <p className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 size={16} /> Pesan terkirim. Terima kasih!
            </p>
          )}
          {status === "error" && (
            <p className="flex items-center gap-2 text-sm text-rose-600 dark:text-rose-400">
              <AlertCircle size={16} /> {errorMsg}
            </p>
          )}
        </form>
      </GlassCard>
    </section>
  );
}
