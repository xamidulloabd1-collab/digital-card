"use client";
import { useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";
import { db } from "@/lib/database/db";
import { CardPreview } from "@/components/preview/CardPreview";
import type { DigitalCard } from "@/types";
import { Button } from "@/components/ui/Button";
import { downloadVCard } from "@/lib/vcard/generate";

function PublicCardInner() {
  const params = useParams();
  const slug = String(params.slug);
  const [card, setCard] = useState<DigitalCard | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    db.cards.where("slug").equals(slug).first().then((c) => {
      setCard(c || null);
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="p-8">Loading...</div>;
  if (!card)
    return (
      <div className="min-h-screen flex items-center justify-center flex-col p-8 text-center">
        <h1 className="font-serif text-3xl mb-2">Card not found</h1>
        <p className="text-slate text-sm mb-4">Slug: {slug}</p>
        <p className="text-xs text-slate max-w-md">
          This is a local browser preview. To share globally, deploy to Vercel or use a reachable network URL.
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-obsidian flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <CardPreview card={card} interactive />
        <div className="mt-4 flex gap-2">
          <Button className="w-full" onClick={() => downloadVCard(card)}>
            Save Contact (.vcf)
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function PublicCardPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <PublicCardInner />
    </Suspense>
  );
}
