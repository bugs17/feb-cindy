"use client";

import { FormEvent, useEffect, useState } from "react";
import { defaultSettings, type StoryBeat, type WeddingSettings } from "@/lib/settings";

export default function SettingsPage() {
  const [settings, setSettings] = useState<WeddingSettings>(defaultSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((response) => response.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      });
  }, []);

  function update<K extends keyof WeddingSettings>(key: K, value: WeddingSettings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function updateStory(index: number, patch: Partial<StoryBeat>) {
    setSettings((current) => ({
      ...current,
      story: current.story.map((beat, i) => (i === index ? { ...beat, ...patch } : beat)),
    }));
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setMessage(response.ok ? "Pengaturan tersimpan." : "Gagal menyimpan.");
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-maroon">Pengaturan Undangan</h1>
          <p className="mt-1 text-sm text-maroon/60">
            Nama, jadwal, lokasi, dan naskah undangan.
          </p>
        </div>
        <button className="rounded-full bg-maroon px-5 py-2 text-sm text-ivory">
          Simpan
        </button>
      </div>
      {message ? <p className="text-sm text-maroon">{message}</p> : null}

      <section className="admin-card grid gap-4 p-5 md:grid-cols-2">
        <Field label="Nama panggilan mempelai wanita" value={settings.brideName} onChange={(v) => update("brideName", v)} />
        <Field label="Nama panggilan mempelai pria" value={settings.groomName} onChange={(v) => update("groomName", v)} />
        <Field label="Nama lengkap wanita" value={settings.brideFullName} onChange={(v) => update("brideFullName", v)} />
        <Field label="Nama lengkap pria" value={settings.groomFullName} onChange={(v) => update("groomFullName", v)} />
        <Area label="Orang tua wanita" value={settings.brideParents} onChange={(v) => update("brideParents", v)} />
        <Area label="Orang tua pria" value={settings.groomParents} onChange={(v) => update("groomParents", v)} />
      </section>

      <section className="admin-card grid gap-4 p-5 md:grid-cols-2">
        <Field
          label="Tanggal countdown (ISO)"
          value={settings.weddingDate}
          onChange={(v) => update("weddingDate", v)}
        />
        <Field
          label="Judul upacara (Pemberkatan)"
          value={settings.ceremonyTitle}
          onChange={(v) => update("ceremonyTitle", v)}
        />
        <Field label="Tanggal pemberkatan" value={settings.akadDate} onChange={(v) => update("akadDate", v)} />
        <Field label="Waktu pemberkatan" value={settings.akadTime} onChange={(v) => update("akadTime", v)} />
        <Field label="Tempat pemberkatan" value={settings.akadVenue} onChange={(v) => update("akadVenue", v)} />
        <Area label="Alamat pemberkatan" value={settings.akadAddress} onChange={(v) => update("akadAddress", v)} />
        <Field label="Tanggal resepsi" value={settings.resepsiDate} onChange={(v) => update("resepsiDate", v)} />
        <Field label="Waktu resepsi" value={settings.resepsiTime} onChange={(v) => update("resepsiTime", v)} />
        <Field label="Tempat resepsi" value={settings.resepsiVenue} onChange={(v) => update("resepsiVenue", v)} />
        <Area label="Alamat resepsi" value={settings.resepsiAddress} onChange={(v) => update("resepsiAddress", v)} />
        <Field label="URL Google Maps" value={settings.mapsUrl} onChange={(v) => update("mapsUrl", v)} />
        <Field label="URL embed peta" value={settings.mapsEmbedUrl} onChange={(v) => update("mapsEmbedUrl", v)} />
      </section>

      <section className="admin-card grid gap-4 p-5">
        <Area
          label="Kalimat pembuka (Sakramen Perkawinan)"
          value={settings.openingMessage}
          onChange={(v) => update("openingMessage", v)}
        />
        <Area label="Ayat / kutipan" value={settings.quote} onChange={(v) => update("quote", v)} />
        <Field label="Sumber kutipan" value={settings.quoteSource} onChange={(v) => update("quoteSource", v)} />
        {settings.story.map((beat, index) => (
          <div key={index} className="grid gap-2 rounded-2xl bg-maroon/5 p-4">
            <Field
              label={`Kisah ${index + 1} — judul`}
              value={beat.title}
              onChange={(v) => updateStory(index, { title: v })}
            />
            <Area
              label="Isi"
              value={beat.text}
              onChange={(v) => updateStory(index, { text: v })}
            />
          </div>
        ))}
        <Area
          label="Pesan penutup"
          value={settings.closingMessage}
          onChange={(v) => update("closingMessage", v)}
        />
        <Area
          label="Turut mengundang — pihak perempuan (satu baris satu nama)"
          value={settings.hostsBride.join("\n")}
          onChange={(v) =>
            update(
              "hostsBride",
              v.split("\n").map((line) => line.trim()).filter(Boolean),
            )
          }
        />
        <Area
          label="Turut mengundang — pihak laki-laki (satu baris satu nama)"
          value={settings.hostsGroom.join("\n")}
          onChange={(v) =>
            update(
              "hostsGroom",
              v.split("\n").map((line) => line.trim()).filter(Boolean),
            )
          }
        />
      </section>

      <section className="admin-card grid gap-4 p-5 md:grid-cols-3">
        <Field label="Bank" value={settings.bankName} onChange={(v) => update("bankName", v)} />
        <Field label="No. rekening" value={settings.bankAccount} onChange={(v) => update("bankAccount", v)} />
        <Field label="Atas nama" value={settings.bankHolder} onChange={(v) => update("bankHolder", v)} />
      </section>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm text-maroon/70">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full rounded-xl border border-maroon/15 bg-white px-3 py-2 text-maroon outline-none"
      />
    </label>
  );
}

function Area({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block text-sm text-maroon/70">
      {label}
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-h-24 w-full rounded-xl border border-maroon/15 bg-white px-3 py-2 text-maroon outline-none"
      />
    </label>
  );
}
