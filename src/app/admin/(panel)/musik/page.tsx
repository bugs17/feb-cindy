"use client";

import { FormEvent, useEffect, useState } from "react";
import { Music, Trash2 } from "lucide-react";

type Track = {
  id: string;
  title: string;
  filename: string;
  isActive: boolean;
};

export default function MusicPage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    const response = await fetch("/api/admin/music");
    const data = (await response.json()) as { tracks: Track[] };
    setTracks(data.tracks ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function upload(event: FormEvent) {
    event.preventDefault();
    if (!file || !title.trim()) {
      setMessage("Judul dan file MP3 wajib diisi.");
      return;
    }
    const form = new FormData();
    form.append("title", title.trim());
    form.append("file", file);
    const response = await fetch("/api/admin/music", {
      method: "POST",
      body: form,
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error ?? "Upload gagal.");
      return;
    }
    setTitle("");
    setFile(null);
    setMessage("Lagu berhasil diunggah.");
    load();
  }

  async function activate(id: string) {
    await fetch("/api/admin/music", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  }

  async function remove(id: string) {
    if (!confirm("Hapus lagu ini?")) return;
    await fetch(`/api/admin/music?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-maroon">Musik Undangan</h1>
        <p className="mt-1 text-sm text-maroon/60">
          Unggah beberapa lagu, lalu pilih satu yang diputar otomatis saat hadirin membuka
          undangan.
        </p>
      </div>

      <form onSubmit={upload} className="admin-card space-y-3 p-5">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Judul lagu, misalnya Romantic Piano"
          className="w-full rounded-xl border border-maroon/15 px-3 py-2 outline-none"
        />
        <input
          type="file"
          accept="audio/mpeg,.mp3"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="w-full text-sm"
        />
        <button className="rounded-full bg-maroon px-4 py-2 text-sm text-ivory">
          Unggah Lagu
        </button>
        {message ? <p className="text-sm text-maroon/70">{message}</p> : null}
      </form>

      <div className="space-y-3">
        {tracks.length === 0 ? (
          <div className="admin-card p-8 text-center text-sm text-maroon/50">
            Belum ada lagu. Unggah file MP3 untuk mulai.
          </div>
        ) : (
          tracks.map((track) => (
            <div
              key={track.id}
              className="admin-card flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-maroon/10 text-maroon">
                  <Music className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-medium text-maroon-deep">{track.title}</p>
                  <audio controls src={`/api/media/music/${track.filename}`} className="mt-2 h-8" preload="metadata" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => activate(track.id)}
                  className={`rounded-full px-4 py-2 text-sm ${
                    track.isActive
                      ? "bg-maroon text-ivory"
                      : "border border-maroon/15 text-maroon"
                  }`}
                >
                  {track.isActive ? "Sedang dipakai" : "Pilih lagu ini"}
                </button>
                <button
                  type="button"
                  onClick={() => remove(track.id)}
                  className="rounded-full p-2 text-maroon/50 hover:bg-maroon/5 hover:text-maroon"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
