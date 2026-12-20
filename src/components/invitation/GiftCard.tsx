"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

export function GiftCard({
  bankName,
  bankAccount,
  bankHolder,
}: {
  bankName: string;
  bankAccount: string;
  bankHolder: string;
}) {
  const [copied, setCopied] = useState<"idle" | "ok" | "error">("idle");

  async function copy() {
    const text = `${bankName}\n${bankAccount}\n${bankHolder}`;
    try {
      await navigator.clipboard.writeText(bankAccount);
      setCopied("ok");
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setCopied("ok");
      } catch {
        setCopied("error");
      }
    }
    window.setTimeout(() => setCopied("idle"), 2200);
  }

  return (
    <motion.button
      type="button"
      onClick={copy}
      className="frame-border mt-6 w-full rounded-[1.6rem] bg-white/80 px-6 py-7 text-center"
      aria-label="Salin nomor rekening"
      whileHover={{ y: -6, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
    >
      <p className="text-xs tracking-[0.2em] text-maroon/50 uppercase">{bankName}</p>
      <p className="mt-3 select-all font-mono text-[1.35rem] tracking-[0.08em] text-maroon">
        {bankAccount}
      </p>
      <p className="mt-1 text-sm text-maroon/65">a.n. {bankHolder}</p>
      <motion.span
        className={`mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs tracking-wide ${
          copied === "ok"
            ? "bg-maroon text-ivory"
            : "border border-maroon/20 text-maroon"
        }`}
        animate={copied === "ok" ? { scale: [1, 1.08, 1] } : { scale: 1 }}
      >
        {copied === "ok" ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Tersalin
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Ketuk untuk menyalin
          </>
        )}
      </motion.span>
      {copied === "error" ? (
        <p className="mt-2 text-xs text-maroon/60">
          Salin manual: tahan nomor di atas, lalu pilih Salin.
        </p>
      ) : null}
    </motion.button>
  );
}
