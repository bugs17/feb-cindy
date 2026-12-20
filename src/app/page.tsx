import Link from "next/link";

export default function HomePage() {
  return (
    <div className="invite-shell grid min-h-dvh place-items-center px-4">
      <div className="invite-frame paper-grain flex min-h-[80dvh] flex-col items-center justify-center px-8 py-16 text-center">
        <p className="font-cinzel text-[11px] tracking-[0.38em] text-maroon/60 uppercase">
          The Wedding Of
        </p>
        <h1 className="font-script mt-5 text-6xl leading-none text-maroon">
          Cindy
        </h1>
        <p className="font-script my-1 text-3xl text-gold">&</p>
        <h1 className="font-script text-6xl leading-none text-maroon">Febrian</h1>
        <p className="mt-6 max-w-xs text-sm leading-6 text-maroon/60">
          Undangan ini bersifat personal. Silakan buka tautan khusus yang dikirimkan
          kepada Anda, atau masuk ke dashboard admin.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/invite/preview"
            className="rounded-full bg-maroon px-6 py-3 text-sm tracking-[0.16em] text-ivory uppercase"
          >
            Lihat Pratinjau
          </Link>
          <Link
            href="/admin"
            className="rounded-full border border-maroon/20 px-6 py-3 text-sm tracking-[0.16em] text-maroon uppercase"
          >
            Dashboard Admin
          </Link>
        </div>
      </div>
    </div>
  );
}
