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

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const minutes = Math.max(0, Math.floor(diff / 60_000));
  if (minutes < 1) return "Baru saja";
  if (minutes < 60) return `${minutes} mnt`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} jam`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} hr`;
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "short",
  });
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
    <div className="wish-panel">
      <form onSubmit={submit} className="wish-composer">
        <div className="wish-comment-avatar">{initialOf(name || guestName)}</div>
        <div className="wish-composer-fields">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Nama"
            className="wish-composer-input"
          />
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tulis komentar..."
            rows={2}
            className="wish-composer-input wish-composer-text"
          />
          <button
            type="submit"
            disabled={status === "saving"}
            className="wish-composer-send"
          >
            {status === "saving" ? "Mengirim..." : "Kirim"}
          </button>
          {status === "error" ? (
            <p className="text-xs text-red-700">Gagal mengirim ucapan.</p>
          ) : null}
        </div>
      </form>

      {wishes.length === 0 ? (
        <p className="px-4 py-6 text-center text-sm text-maroon/50">
          Jadilah yang pertama memberi ucapan.
        </p>
      ) : (
        <div className="wish-feed">
          {wishes.map((wish) => (
            <article key={wish.id} className="wish-comment">
              <div className="wish-comment-avatar">{initialOf(wish.name)}</div>
              <div className="min-w-0 flex-1">
                <div className="wish-comment-bubble">
                  <p className="wish-comment-name">{wish.name}</p>
                  <p className="wish-comment-text">{wish.message}</p>
                </div>
                <p className="wish-comment-time">{timeAgo(wish.createdAt)}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
