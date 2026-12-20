"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!response.ok) {
      setError("Password tidak sesuai.");
      setLoading(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="grid min-h-dvh place-items-center bg-maroon-deep px-4">
      <form
        onSubmit={submit}
        className="w-full max-w-sm rounded-[2rem] bg-ivory p-8 text-center shadow-2xl"
      >
        <p className="font-cinzel text-[11px] tracking-[0.3em] text-maroon/50 uppercase">
          Admin
        </p>
        <h1 className="font-script mt-2 text-5xl text-maroon">Feb Undangan</h1>
        <p className="mt-2 text-sm text-maroon/60">Masuk untuk mengelola tamu dan undangan.</p>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Password admin"
          className="mt-6 w-full rounded-2xl border border-maroon/15 bg-white px-4 py-3 text-maroon outline-none"
        />
        {error ? <p className="mt-3 text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="mt-5 w-full rounded-full bg-maroon py-3 text-sm tracking-[0.16em] text-ivory uppercase disabled:opacity-60"
        >
          {loading ? "Memeriksa..." : "Masuk"}
        </button>
      </form>
    </div>
  );
}
