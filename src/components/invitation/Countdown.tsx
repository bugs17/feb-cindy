"use client";

import { useEffect, useMemo, useState } from "react";

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function Countdown({ target }: { target: string }) {
  const date = useMemo(() => new Date(target).getTime(), [target]);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const diff = now === null ? 0 : Math.max(0, date - now);
  const items = [
    { label: "Hari", value: Math.floor(diff / 86_400_000) },
    { label: "Jam", value: Math.floor((diff % 86_400_000) / 3_600_000) },
    { label: "Menit", value: Math.floor((diff % 3_600_000) / 60_000) },
    { label: "Detik", value: Math.floor((diff % 60_000) / 1000) },
  ];

  return (
    <div className="grid grid-cols-4 gap-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-maroon/10 bg-white/70 px-1 py-3 text-center shadow-sm backdrop-blur"
        >
          <p className="font-display text-2xl text-maroon">
            {now === null ? "--" : pad(item.value)}
          </p>
          <p className="mt-1 text-[10px] tracking-[0.18em] text-maroon/50 uppercase">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
