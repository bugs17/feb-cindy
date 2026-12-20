export default function InviteNotFound() {
  return (
    <div className="grid min-h-dvh place-items-center bg-maroon-deep px-6 text-center text-ivory">
      <div>
        <p className="font-cinzel text-xs tracking-[0.3em] uppercase">Undangan</p>
        <h1 className="font-script mt-3 text-5xl">Tautan tidak ditemukan</h1>
        <p className="mt-4 max-w-sm text-sm leading-6 text-gold-soft/80">
          Maaf, undangan ini tidak valid atau sudah tidak tersedia. Mohon gunakan tautan
          yang dikirimkan secara khusus kepada Anda.
        </p>
      </div>
    </div>
  );
}
