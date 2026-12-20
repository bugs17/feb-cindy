"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Heart,
  Images,
  LayoutDashboard,
  LogOut,
  Music,
  Settings,
  Users,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Ringkasan", icon: LayoutDashboard },
  { href: "/admin/tamu", label: "Tamu", icon: Users },
  { href: "/admin/musik", label: "Musik", icon: Music },
  { href: "/admin/galeri", label: "Galeri", icon: Images },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-dvh bg-[#f7f1ec] text-ink">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-maroon-deep p-6 text-ivory lg:flex">
        <div className="flex items-center gap-2">
          <Heart className="h-5 w-5 fill-gold-soft text-gold-soft" />
          <div>
            <p className="font-display text-xl">Feb Undangan</p>
            <p className="text-[11px] tracking-[0.18em] text-gold-soft/80 uppercase">
              Admin Dashboard
            </p>
          </div>
        </div>
        <nav className="mt-10 space-y-1">
          {links.map((link) => {
            const active =
              link.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
                  active
                    ? "bg-white/10 text-gold-soft"
                    : "text-ivory/75 hover:bg-white/5 hover:text-ivory"
                }`}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={logout}
          className="mt-auto flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-ivory/70 hover:bg-white/5"
        >
          <LogOut className="h-4 w-4" />
          Keluar
        </button>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-maroon/10 bg-[#f7f1ec]/90 px-4 py-3 backdrop-blur lg:hidden">
          <p className="font-display text-lg text-maroon">Feb Undangan</p>
          <button type="button" onClick={logout} className="text-sm text-maroon">
            Keluar
          </button>
        </header>
        <nav className="flex gap-2 overflow-x-auto border-b border-maroon/10 px-4 py-2 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs ${
                pathname === link.href
                  ? "bg-maroon text-ivory"
                  : "bg-white text-maroon"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
