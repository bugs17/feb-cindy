"use client";

import { FormEvent, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

type ImageItem = {
  id: string;
  filename: string;
  caption: string;
};

export default function GalleryPage() {
  const [images, setImages] = useState<ImageItem[]>([]);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  async function load() {
    const response = await fetch("/api/admin/gallery");
    const data = (await response.json()) as { images: ImageItem[] };
    setImages(data.images ?? []);
  }

  useEffect(() => {
    load();
  }, []);

  async function upload(event: FormEvent) {
    event.preventDefault();
    if (!file) {
      setMessage("Pilih foto terlebih dahulu.");
      return;
    }
    const form = new FormData();
    form.append("file", file);
    form.append("caption", caption);
    const response = await fetch("/api/admin/gallery", {
      method: "POST",
      body: form,
    });
    const data = await response.json();
    if (!response.ok) {
      setMessage(data.error ?? "Upload gagal.");
      return;
    }
    setCaption("");
    setFile(null);
    setMessage("Foto ditambahkan.");
    load();
  }

  async function remove(id: string) {
    if (!confirm("Hapus foto ini?")) return;
    await fetch(`/api/admin/gallery?id=${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-maroon">Galeri</h1>
        <p className="mt-1 text-sm text-maroon/60">
          Unggah foto prewedding atau momen pasangan. Foto tampil di undangan.
        </p>
      </div>
      <form onSubmit={upload} className="admin-card space-y-3 p-5">
        <input
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="Keterangan (opsional)"
          className="w-full rounded-xl border border-maroon/15 px-3 py-2 outline-none"
        />
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
        />
        <button className="rounded-full bg-maroon px-4 py-2 text-sm text-ivory">
          Unggah Foto
        </button>
        {message ? <p className="text-sm text-maroon/70">{message}</p> : null}
      </form>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((image) => (
          <figure key={image.id} className="admin-card overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/gallery/${image.filename}`}
              alt={image.caption || "Galeri"}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="flex items-center justify-between p-3 text-sm">
              <span className="text-maroon/70">{image.caption || "Tanpa keterangan"}</span>
              <button type="button" onClick={() => remove(image.id)}>
                <Trash2 className="h-4 w-4 text-maroon/50" />
              </button>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
