"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { Check, Copy, MessageCircle, Plus, Trash2, Upload } from "lucide-react";
import { buildInviteMessage, buildWhatsAppLink } from "@/lib/whatsapp";

type Guest = {
  id: string;
  name: string;
  whatsapp: string;
  slug: string;
  rsvp: { attending: boolean; guestCount: number } | null;
};

export default function GuestsPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);

  async function load() {
    const response = await fetch("/api/admin/guests");
    const data = (await response.json()) as { guests: Guest[] };
    setGuests(data.guests ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return guests;
    return guests.filter(
      (guest) =>
        guest.name.toLowerCase().includes(q) || guest.whatsapp.includes(q),
    );
  }, [guests, query]);

  function inviteUrl(slug: string) {
    return `${window.location.origin}/invite/${slug}`;
  }

  async function copyLink(guest: Guest) {
    const url = inviteUrl(guest.slug);
    await navigator.clipboard.writeText(url);
    setCopied(guest.id);
    window.setTimeout(() => setCopied(null), 1600);
  }

  async function addGuest(event: FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/admin/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, whatsapp }),
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error ?? "Gagal menambah tamu.");
      return;
    }
    setName("");
    setWhatsapp("");
    setMessage("Tamu berhasil ditambahkan.");
    load();
  }

  async function removeGuest(id: string) {
    if (!confirm("Hapus tamu ini?")) return;
    await fetch(`/api/admin/guests?id=${id}`, { method: "DELETE" });
    load();
  }

  async function importCsv(file: File) {
    setImporting(true);
    const form = new FormData();
    form.append("file", file);
    const response = await fetch("/api/admin/guests/import", {
      method: "POST",
      body: form,
    });
    const data = await response.json();
    setImporting(false);
    if (!response.ok) {
      setMessage(data.error ?? "Import CSV gagal.");
      return;
    }
    setMessage(
      `Import selesai: ${data.imported} masuk, ${data.skipped} dilewati (duplikat).`,
    );
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-maroon">Tamu Undangan</h1>
        <p className="mt-1 text-sm text-maroon/60">
          Import CSV berisi nama dan nomor WhatsApp. Setiap tamu otomatis mendapat tautan
          unik.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <form onSubmit={addGuest} className="admin-card space-y-3 p-5">
          <p className="font-medium text-maroon">Tambah tamu manual</p>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Nama hadirin"
            className="w-full rounded-xl border border-maroon/15 px-3 py-2 outline-none"
          />
          <input
            value={whatsapp}
            onChange={(event) => setWhatsapp(event.target.value)}
            placeholder="Nomor WhatsApp, contoh 0812..."
            className="w-full rounded-xl border border-maroon/15 px-3 py-2 outline-none"
          />
          <button className="inline-flex items-center gap-2 rounded-full bg-maroon px-4 py-2 text-sm text-ivory">
            <Plus className="h-4 w-4" />
            Simpan
          </button>
        </form>

        <label className="admin-card flex cursor-pointer flex-col items-center justify-center gap-2 p-5 text-center">
          <Upload className="h-6 w-6 text-maroon" />
          <p className="font-medium text-maroon">Import CSV</p>
          <p className="max-w-sm text-sm text-maroon/60">
            Kolom: nama,whatsapp. Nomor 08xx akan diubah ke 62xx.
            {importing ? " Mengimpor..." : ""}
          </p>
          <a href="/contoh-tamu.csv" className="text-xs text-maroon underline">
            Unduh contoh CSV
          </a>
          <input
            type="file"
            accept=".csv,text/csv"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) importCsv(file);
              event.target.value = "";
            }}
          />
        </label>
      </div>

      {message ? (
        <p className="rounded-xl bg-maroon/5 px-4 py-3 text-sm text-maroon">{message}</p>
      ) : null}

      <div className="admin-card overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-maroon/10 p-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-maroon/60">{filtered.length} tamu</p>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Cari nama atau nomor..."
            className="rounded-full border border-maroon/15 px-4 py-2 text-sm outline-none md:w-72"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-maroon/5 text-maroon/70">
              <tr>
                <th className="px-4 py-3 font-medium">Nama</th>
                <th className="px-4 py-3 font-medium">WhatsApp</th>
                <th className="px-4 py-3 font-medium">RSVP</th>
                <th className="px-4 py-3 font-medium">Tautan</th>
                <th className="px-4 py-3 font-medium" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((guest) => {
                const url = typeof window === "undefined" ? "" : inviteUrl(guest.slug);
                const wa = buildWhatsAppLink(
                  guest.whatsapp,
                  buildInviteMessage(guest.name, url || `/invite/${guest.slug}`),
                );
                return (
                  <tr key={guest.id} className="border-t border-maroon/10">
                    <td className="px-4 py-3 font-medium text-maroon-deep">
                      {guest.name}
                    </td>
                    <td className="px-4 py-3 text-maroon/70">{guest.whatsapp}</td>
                    <td className="px-4 py-3">
                      {guest.rsvp ? (
                        <span
                          className={
                            guest.rsvp.attending ? "text-emerald-700" : "text-maroon"
                          }
                        >
                          {guest.rsvp.attending
                            ? `Hadir (${guest.rsvp.guestCount})`
                            : "Berhalangan"}
                        </span>
                      ) : (
                        <span className="text-maroon/40">Belum</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => copyLink(guest)}
                          className="inline-flex items-center gap-1 rounded-full border border-maroon/15 px-3 py-1 text-xs"
                        >
                          {copied === guest.id ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copied === guest.id ? "Tersalin" : "Salin link"}
                        </button>
                        <a
                          href={wa}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-3 py-1 text-xs text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => removeGuest(guest.id)}
                        className="rounded-full p-2 text-maroon/50 hover:bg-maroon/5 hover:text-maroon"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
