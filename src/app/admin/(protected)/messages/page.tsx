import { getMessages } from "@/lib/db";
import { MessageList } from "@/components/admin/MessageList";

export default async function AdminMessagesPage() {
  const messages = await getMessages();

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-sky-950 dark:text-white">Inbox Pesan</h1>
      <p className="mt-1 mb-6 text-sm text-sky-800/70 dark:text-sky-100/60">
        Pesan yang dikirim pengunjung lewat formulir kontak.
      </p>
      <MessageList messages={messages} />
    </div>
  );
}
