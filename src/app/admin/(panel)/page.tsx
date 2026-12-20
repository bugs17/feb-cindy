"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Music, Users, MessageCircleHeart } from "lucide-react";

type Stats = {
  guests: number;
  attending: number;
  declining: number;
  pending: number;
  wishes: number;
  activeMusic: string | null;
};

export default function AdminHomePage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((response) => response.json())
      .then(setStats)
      .catch(() => setStats(null));
  }, []);

  const cards = [
    { label: "Total Tamu", value: stats?.guests ?? "—", icon: Users },
    { label: "Hadir", value: stats?.attending ?? "—", icon: Heart },
    { label: "Belum RSVP", value: stats?.pending ?? "—", icon: Users },
    { label: "Ucapan", value: stats?.wishes ?? "—", icon: MessageCircleHeart },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-maroon">Ringkasan</h1>
        <p className="mt-1 text-sm text-maroon/60">
          Kelola tamu, lagu, dan isi undangan dari satu tempat.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="admin-card p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-maroon/60">{card.label}</p>
                <Icon className="h-4 w-4 text-maroon" />
              </div>
              <p className="font-display mt-3 text-3xl text-maroon-deep">{card.value}</p>
            </div>
          );
        })}
      </div>
      <div className="admin-card flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-2 text-sm text-maroon/60">
            <Music className="h-4 w-4" />
            Lagu aktif
          </p>
          <p className="font-display mt-1 text-2xl text-maroon">
            {stats?.activeMusic ?? "Belum ada lagu dipilih"}
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin/tamu"
            className="rounded-full bg-maroon px-4 py-2 text-sm text-ivory"
          >
            Import Tamu
          </Link>
          <Link
            href="/invite/preview"
            className="rounded-full border border-maroon/20 px-4 py-2 text-sm text-maroon"
          >
            Lihat Undangan
          </Link>
        </div>
      </div>
    </div>
  );
}
