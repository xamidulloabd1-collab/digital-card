"use client";
import { useCardStore } from "@/stores/useCardStore";
import { CardPreview } from "@/components/preview/CardPreview";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, Palette, TrendingUp } from "lucide-react";

export default function StudioOverview() {
  const { cards, createCard } = useCardStore();
  const router = useRouter();
  const active = cards.filter((c) => !c.archived);
  const favorites = cards.filter((c) => c.favorite);
  const latest = cards[0];

  async function quickCreate() {
    const c = await createCard();
    router.push(`/studio/designer?id=${c.id}`);
  }

  return (
    <div className="p-8 max-w-6xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-4xl font-bold">Studio</h1>
          <p className="text-slate text-sm mt-1">Your identity. One smart card.</p>
        </div>
        <Button onClick={quickCreate}>+ Quick Create Card</Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Stat icon={<CreditCard />} label="Total Cards" value={cards.length} />
        <Stat icon={<Palette />} label="Active" value={active.length} />
        <Stat icon={<TrendingUp />} label="Favorites" value={favorites.length} />
      </div>

      {latest ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="font-serif text-2xl mb-4">Latest Card</h2>
            <CardPreview card={latest} />
            <div className="mt-4 flex gap-2">
              <Link href={`/studio/designer?id=${latest.id}`}><Button>Edit</Button></Link>
              <Link href={`/card/${latest.slug}`}><Button variant="secondary">View Public</Button></Link>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl mb-4">All Cards</h2>
            <div className="flex flex-col gap-2">
              {cards.map((c) => (
                <Link key={c.id} href={`/studio/designer?id=${c.id}`}
                  className="p-4 rounded-xl border border-obsidian/10 dark:border-white/10 hover:border-violet transition">
                  <div className="font-semibold">{c.name}</div>
                  <div className="text-xs text-slate">{c.title} · {c.slug}</div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-12 rounded-2xl border-2 border-dashed border-obsidian/15 dark:border-white/15 text-center">
          <p className="text-slate mb-4">No cards yet. Create your first digital identity!</p>
          <Button onClick={quickCreate}>+ Create First Card</Button>
        </div>
      )}
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10 dark:border-white/10">
      <div className="flex items-center gap-3 text-violet mb-2">{icon}</div>
      <div className="text-3xl font-bold">{value}</div>
      <div className="text-xs text-slate uppercase tracking-wide">{label}</div>
    </div>
  );
}
