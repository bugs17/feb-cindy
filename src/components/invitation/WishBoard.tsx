"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type Wish = {
  id: string;
  name: string;
  message: string;
  createdAt: string;
};

function initialOf(name: string) {
  return (name.trim()[0] ?? "?").toUpperCase();
}

export function WishBoard({
  slug,
  guestName,
  initialWishes,
}: {
  slug: string;
  guestName: string;
  initialWishes: Wish[];
}) {
  const [wishes, setWishes] = useState(initialWishes);
  const [name, setName] = useState(guestName);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");
    const response = await fetch("/api/wishes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, name, message }),
    });
    if (!response.ok) {
      setStatus("error");
      return;
    }
    const data = (await response.json()) as { wish: Wish };
    setWishes((current) => [data.wish, ...current]);
    setMessage("");
    setStatus("idle");
  }

  return (
    <div>
      <motion.form
        onSubmit={submit}
        className="frame-border rounded-[1.6rem] bg-white/80 p-5"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Nama"
          className="w-full rounded-xl border border-maroon/15 bg-ivory px-3 py-2 text-sm text-maroon outline-none"
        />
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tulis ucapan dan doa terbaik..."
          className="mt-3 min-h-24 w-full rounded-xl border border-maroon/15 bg-ivory px-3 py-2 text-sm text-maroon outline-none"
        />
        <motion.button
          type="submit"
          disabled={status === "saving"}
          className="mt-3 w-full rounded-full bg-maroon py-3 text-sm tracking-[0.16em] text-ivory uppercase disabled:opacity-60"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          {status === "saving" ? "Mengirim..." : "Kirim Ucapan"}
        </motion.button>
        {status === "error" ? (
          <p className="mt-2 text-center text-xs text-red-700">Gagal mengirim ucapan.</p>
        ) : null}
      </motion.form>

      {wishes.length === 0 ? (
        <p className="mt-6 text-center text-sm text-maroon/50">
          Jadilah yang pertama memberi ucapan.
        </p>
      ) : (
        <div className="mt-6 space-y-3 pb-8">
          {wishes.map((wish, index) => (
            <motion.article
              key={wish.id}
              className="rounded-2xl bg-white/92 px-4 py-3 shadow-sm ring-1 ring-gold/25"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: Math.min(index, 8) * 0.04, duration: 0.4 }}
            >
              <div className="flex items-center gap-2">
                <div className="wish-avatar mb-0">{initialOf(wish.name)}</div>
                <p className="font-display text-[16px] leading-tight text-maroon">{wish.name}</p>
              </div>
              <p className="mt-2 whitespace-pre-wrap text-[13px] leading-5 text-maroon/80">
                {wish.message}
              </p>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
