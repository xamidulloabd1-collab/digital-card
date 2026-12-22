"use client";
import { useState, useEffect } from "react";
import { db, uid } from "@/lib/database/db";
import type { PortfolioBlock } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { useCardStore } from "@/stores/useCardStore";
import { Trash2, Plus, ArrowUp, ArrowDown } from "lucide-react";
import { toast } from "sonner";

export default function PortfolioPage() {
  const { cards } = useCardStore();
  const [selectedCardId, setSelectedCardId] = useState<string>("");
  const [blocks, setBlocks] = useState<PortfolioBlock[]>([]);
  const [newType, setNewType] = useState<PortfolioBlock["type"]>("text");

  useEffect(() => {
    if (cards.length && !selectedCardId) setSelectedCardId(cards[0].id);
  }, [cards, selectedCardId]);

  useEffect(() => {
    if (selectedCardId) {
      db.blocks.where("cardId").equals(selectedCardId).sortBy("order").then(setBlocks);
    }
  }, [selectedCardId]);

  async function addBlock() {
    if (!selectedCardId) return;
    const block: PortfolioBlock & { cardId: string } = {
      id: uid("blk"),
      cardId: selectedCardId,
      type: newType,
      title: "New Block",
      content: "",
      order: blocks.length,
    };
    await db.blocks.add(block);
    setBlocks([...blocks, block]);
  }

  async function updateBlock(id: string, patch: Partial<PortfolioBlock>) {
    await db.blocks.update(id, patch);
    setBlocks(blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  }

  async function deleteBlock(id: string) {
    await db.blocks.delete(id);
    setBlocks(blocks.filter((b) => b.id !== id));
  }

  async function move(id: string, dir: -1 | 1) {
    const idx = blocks.findIndex((b) => b.id === id);
    const swap = idx + dir;
    if (swap < 0 || swap >= blocks.length) return;
    const a = blocks[idx], b = blocks[swap];
    await db.blocks.update(a.id, { order: swap });
    await db.blocks.update(b.id, { order: idx });
    const next = [...blocks];
    [next[idx], next[swap]] = [next[swap], next[idx]];
    setBlocks(next);
    toast.success("Moved");
  }

  return (
    <div className="p-8 max-w-4xl">
      <h1 className="font-serif text-4xl font-bold mb-2">Portfolio Blocks</h1>
      <p className="text-slate text-sm mb-6">Modular portfolio builder.</p>

      <div className="mb-6">
        <Label>Select Card</Label>
        <select
          value={selectedCardId}
          onChange={(e) => setSelectedCardId(e.target.value)}
          className="w-full p-2 rounded-lg border border-obsidian/15 dark:border-white/15 bg-white dark:bg-white/5"
        >
          {cards.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2 mb-6">
        <select
          value={newType}
          onChange={(e) => setNewType(e.target.value as PortfolioBlock["type"])}
          className="p-2 rounded-lg border border-obsidian/15 dark:border-white/15 bg-white dark:bg-white/5"
        >
          <option value="text">Text</option>
          <option value="project">Project</option>
          <option value="service">Service</option>
          <option value="achievement">Achievement</option>
          <option value="testimonial">Testimonial</option>
          <option value="timeline">Timeline</option>
          <option value="stats">Stats</option>
          <option value="video">Video</option>
          <option value="gallery">Gallery</option>
        </select>
        <Button onClick={addBlock}><Plus size={16} /> Add Block</Button>
      </div>

      <div className="flex flex-col gap-4">
        {blocks.map((b) => (
          <div key={b.id} className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10">
            <div className="flex justify-between items-center mb-3">
              <div className="text-xs uppercase tracking-wider text-violet">{b.type}</div>
              <div className="flex gap-1">
                <button onClick={() => move(b.id, -1)} className="p-1.5 hover:bg-obsidian/5 rounded"><ArrowUp size={16} /></button>
                <button onClick={() => move(b.id, 1)} className="p-1.5 hover:bg-obsidian/5 rounded"><ArrowDown size={16} /></button>
                <button onClick={() => deleteBlock(b.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
              </div>
            </div>
            <div className="mb-2">
              <Label>Title</Label>
              <Input value={b.title} onChange={(e) => updateBlock(b.id, { title: e.target.value })} />
            </div>
            <div>
              <Label>Content</Label>
              <Textarea value={b.content} onChange={(e) => updateBlock(b.id, { content: e.target.value })} />
            </div>
          </div>
        ))}
        {blocks.length === 0 && <p className="text-slate text-sm">No blocks yet.</p>}
      </div>
    </div>
  );
}
