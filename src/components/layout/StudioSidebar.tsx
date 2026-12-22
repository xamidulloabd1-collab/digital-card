"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, CreditCard, Palette, User, Users, QrCode, Layers, BarChart3, LayoutTemplate, Settings, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/useLang";
import type { Lang } from "@/i18n/translations";

const nav = [
  { href: "/studio", key: "nav.overview", icon: LayoutDashboard },
  { href: "/studio/cards", key: "nav.cards", icon: CreditCard },
  { href: "/studio/designer", key: "nav.designer", icon: Palette },
  { href: "/studio/profile", key: "nav.profile", icon: User },
  { href: "/studio/contacts", key: "nav.contacts", icon: Users },
  { href: "/studio/qr", key: "nav.qr", icon: QrCode },
  { href: "/studio/portfolio", key: "nav.portfolio", icon: Layers },
  { href: "/studio/analytics", key: "nav.analytics", icon: BarChart3 },
  { href: "/studio/templates", key: "nav.templates", icon: LayoutTemplate },
  { href: "/studio/settings", key: "nav.settings", icon: Settings },
];

export function StudioSidebar() {
  const pathname = usePathname();
  const { t, lang, setLang } = useLang();

  return (
    <aside className="w-60 shrink-0 border-r border-obsidian/10 dark:border-white/10 min-h-screen p-4 hidden md:flex flex-col gap-1">
      <Link href="/" className="px-3 py-4 mb-4 block">
        <div className="font-serif text-2xl font-bold">DigitalCard</div>
        <div className="text-[10px] text-slate uppercase tracking-widest">Your identity</div>
      </Link>
      {nav.map((item) => {
        const active = pathname === item.href || (item.href !== "/studio" && pathname.startsWith(item.href));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition",
              active ? "bg-violet text-white" : "hover:bg-obsidian/5 dark:hover:bg-white/10"
            )}
          >
            <Icon size={18} /> {t(item.key)}
          </Link>
        );
      })}

      <div className="mt-auto pt-4 border-t border-obsidian/10 dark:border-white/10">
        <div className="flex items-center gap-2 px-3 text-sm">
          <Globe size={16} className="text-slate" />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
            className="bg-transparent text-sm font-medium outline-none"
          >
            <option value="uz">O'zbekcha</option>
            <option value="ru">Русский</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>
    </aside>
  );
}
