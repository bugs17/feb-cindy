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
        <div className="wish-stage mt-6">
          {wishes.map((wish, index) => (
            <motion.article
              key={wish.id}
              className={`wish-bubble wish-bubble-${(index % 6) + 1}`}
              style={{
                animationDelay: `${(index % 7) * 0.35}s`,
                animationDuration: `${4.2 + (index % 5) * 0.55}s`,
              }}
              initial={{ opacity: 0, scale: 0.7, y: 24 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (index % 6) * 0.08, type: "spring", stiffness: 160, damping: 14 }}
            >
              <div className="wish-avatar">{initialOf(wish.name)}</div>
              <p className="font-display text-[15px] leading-tight text-maroon">{wish.name}</p>
              <p className="mt-1 line-clamp-4 text-[12px] leading-4 text-maroon/70">
                {wish.message}
              </p>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
