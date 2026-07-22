"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, MailOpen, Trash2 } from "lucide-react";
import type { ContactMessage } from "@/types";

export function MessageList({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);

  async function toggleRead(msg: ContactMessage) {
    setBusyId(msg.id);
    try {
      await fetch(`/api/messages/${msg.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !msg.read }),
      });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus pesan ini?")) return;
    setBusyId(id);
    try {
      await fetch(`/api/messages/${id}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setBusyId(null);
    }
  }

  if (messages.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-white/50 p-8 text-center text-sm text-sky-800/60 dark:border-white/10 dark:text-sky-100/50">
        Belum ada pesan masuk.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`rounded-xl border p-4 backdrop-blur-md transition-colors ${
            msg.read
              ? "border-white/40 bg-white/25 dark:border-white/10 dark:bg-white/[0.03]"
              : "border-sky-300/60 bg-white/60 dark:border-sky-400/30 dark:bg-white/10"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-sky-950 dark:text-white">
                {msg.name}{" "}
                <span className="font-normal text-sky-800/60 dark:text-sky-100/50">
                  &lt;{msg.email}&gt;
                </span>
              </p>
              <p className="mt-1 text-xs text-sky-800/50 dark:text-sky-100/40">
                {new Date(msg.createdAt).toLocaleString("id-ID")}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => toggleRead(msg)}
                disabled={busyId === msg.id}
                title={msg.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/50 bg-white/50 px-3 py-1.5 text-xs font-medium text-sky-800 hover:bg-white/70 disabled:opacity-50 dark:border-white/10 dark:bg-white/10 dark:text-sky-100"
              >
                {msg.read ? <MailOpen size={13} /> : <Mail size={13} />}
                {msg.read ? "Sudah dibaca" : "Belum dibaca"}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(msg.id)}
                disabled={busyId === msg.id}
                className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300/60 bg-rose-50/60 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-100/70 disabled:opacity-50 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-300"
              >
                <Trash2 size={13} /> Hapus
              </button>
            </div>
          </div>

          <p className="mt-3 whitespace-pre-wrap text-sm text-sky-900/80 dark:text-sky-100/70">
            {msg.message}
          </p>
        </div>
      ))}
    </div>
  );
}
