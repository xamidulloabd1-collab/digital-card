"use client";
import { useCardStore } from "@/stores/useCardStore";
import { CardPreview } from "@/components/preview/CardPreview";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { Trash2, Copy, Star, Edit } from "lucide-react";
import { toast } from "sonner";

export default function MyCardsPage() {
  const { cards, createCard, duplicateCard, deleteCard, updateCard } = useCardStore();

  return (
    <div className="p-8">
      <div className="flex justify-between mb-8">
        <h1 className="font-serif text-4xl font-bold">My Cards</h1>
        <Button onClick={async () => { await createCard(); toast.success("Card created"); }}>+ New Card</Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.id} className="flex flex-col gap-3">
            <CardPreview card={c} />
            <div className="flex items-center justify-between px-1">
              <div>
                <div className="font-semibold text-sm">{c.name}</div>
                <div className="text-xs text-slate">{c.slug}</div>
              </div>
              <div className="flex gap-1">
                <button onClick={() => updateCard(c.id, { favorite: !c.favorite })} className="p-2 hover:bg-obsidian/5 rounded-lg">
                  <Star size={16} className={c.favorite ? "fill-violet text-violet" : ""} />
                </button>
                <Link href={`/studio/designer?id=${c.id}`} className="p-2 hover:bg-obsidian/5 rounded-lg"><Edit size={16} /></Link>
                <button onClick={() => duplicateCard(c.id)} className="p-2 hover:bg-obsidian/5 rounded-lg"><Copy size={16} /></button>
                <button onClick={() => { if (confirm("Delete?")) deleteCard(c.id); }} className="p-2 hover:bg-red-50 rounded-lg text-red-600"><Trash2 size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
