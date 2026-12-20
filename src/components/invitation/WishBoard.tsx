"use client";

import { useState } from "react";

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
      <form onSubmit={submit} className="frame-border rounded-[1.6rem] bg-white/80 p-5">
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
        <button
          type="submit"
          disabled={status === "saving"}
          className="mt-3 w-full rounded-full bg-maroon py-3 text-sm tracking-[0.16em] text-ivory uppercase disabled:opacity-60"
        >
          {status === "saving" ? "Mengirim..." : "Kirim Ucapan"}
        </button>
        {status === "error" ? (
          <p className="mt-2 text-center text-xs text-red-700">Gagal mengirim ucapan.</p>
        ) : null}
      </form>

      {wishes.length === 0 ? (
        <p className="mt-6 text-center text-sm text-maroon/50">
          Jadilah yang pertama memberi ucapan.
        </p>
      ) : (
        <div className="wish-stage mt-6">
          {wishes.map((wish, index) => (
            <article
              key={wish.id}
              className={`wish-bubble wish-bubble-${(index % 6) + 1}`}
              style={{
                animationDelay: `${(index % 7) * 0.35}s`,
                animationDuration: `${4.2 + (index % 5) * 0.55}s`,
              }}
            >
              <div className="wish-avatar">{initialOf(wish.name)}</div>
              <p className="font-display text-[15px] leading-tight text-maroon">{wish.name}</p>
              <p className="mt-1 line-clamp-4 text-[12px] leading-4 text-maroon/70">
                {wish.message}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
