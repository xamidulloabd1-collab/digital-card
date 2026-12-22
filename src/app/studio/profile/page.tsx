"use client";
import { useCardStore } from "@/stores/useCardStore";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function ProfilePage() {
  const { cards } = useCardStore();
  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold mb-2">Profile Builder</h1>
      <p className="text-slate text-sm mb-8">Edit your profile content via Card Designer.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cards.map((c) => (
          <Link key={c.id} href={`/studio/designer?id=${c.id}`} className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10 hover:border-violet">
            <div className="font-semibold">{c.name}</div>
            <div className="text-xs text-slate">{c.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
