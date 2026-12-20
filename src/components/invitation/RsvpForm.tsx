"use client";

import { useState } from "react";
import { motion } from "framer-motion";

type RsvpFormProps = {
  slug: string;
  guestName: string;
  initial: {
    attending: boolean;
    guestCount: number;
    message: string | null;
  } | null;
};

export function RsvpForm({ slug, guestName, initial }: RsvpFormProps) {
  const [attending, setAttending] = useState<boolean>(initial?.attending ?? true);
  const [guestCount, setGuestCount] = useState(initial?.guestCount ?? 1);
  const [message, setMessage] = useState(initial?.message ?? "");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(
    initial ? "saved" : "idle",
  );

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        slug,
        attending,
        guestCount,
        message,
      }),
    });
    setStatus(response.ok ? "saved" : "error");
  }

  return (
    <motion.form
      onSubmit={submit}
      className="frame-border rounded-[1.6rem] bg-white/80 p-5"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <p className="text-center text-sm text-maroon/60">
        Yth. <span className="font-medium text-maroon">{guestName}</span>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <motion.button
          type="button"
          onClick={() => setAttending(true)}
          className={`rounded-full py-2.5 text-sm ${
            attending
              ? "bg-maroon text-ivory"
              : "border border-maroon/15 bg-white text-maroon"
          }`}
          whileTap={{ scale: 0.96 }}
          animate={attending ? { scale: 1.02 } : { scale: 1 }}
        >
          Hadir
        </motion.button>
        <motion.button
          type="button"
          onClick={() => setAttending(false)}
          className={`rounded-full py-2.5 text-sm ${
            !attending
              ? "bg-maroon text-ivory"
              : "border border-maroon/15 bg-white text-maroon"
          }`}
          whileTap={{ scale: 0.96 }}
          animate={!attending ? { scale: 1.02 } : { scale: 1 }}
        >
          Berhalangan
        </motion.button>
      </div>
      {attending ? (
        <motion.label
          className="mt-4 block text-sm text-maroon/70"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          Jumlah tamu
          <input
            type="number"
            min={1}
            max={20}
            value={guestCount}
            onChange={(event) => setGuestCount(Number(event.target.value))}
            className="mt-1 w-full rounded-xl border border-maroon/15 bg-ivory px-3 py-2 text-maroon outline-none"
          />
        </motion.label>
      ) : null}
      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Catatan untuk mempelai (opsional)"
        className="mt-4 min-h-24 w-full rounded-xl border border-maroon/15 bg-ivory px-3 py-2 text-sm text-maroon outline-none"
      />
      <motion.button
        type="submit"
        disabled={status === "saving"}
        className="mt-4 w-full rounded-full bg-maroon py-3 text-sm tracking-[0.16em] text-ivory uppercase disabled:opacity-60"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
      >
        {status === "saving" ? "Menyimpan..." : "Kirim Konfirmasi"}
      </motion.button>
      {status === "saved" ? (
        <motion.p
          className="mt-3 text-center text-xs text-maroon/60"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Terima kasih, konfirmasi Anda sudah tersimpan.
        </motion.p>
      ) : null}
      {status === "error" ? (
        <p className="mt-3 text-center text-xs text-red-700">
          Gagal menyimpan RSVP. Coba lagi.
        </p>
      ) : null}
    </motion.form>
  );
}
