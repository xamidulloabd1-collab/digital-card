"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useCardStore } from "@/stores/useCardStore";
import { CardPreview } from "@/components/preview/CardPreview";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { templates } from "@/constants/templates";
import { useEffect, useState, Suspense } from "react";
import { Undo2, Redo2, Download, RotateCcw } from "lucide-react";
import { downloadVCard } from "@/lib/vcard/generate";
import { toast } from "sonner";

function DesignerInner() {
  const sp = useSearchParams();
  const router = useRouter();
  const id = sp.get("id");
  const { cards, updateCard, updateTheme, undo, redo, createCard, setActive, activeId } = useCardStore();
  const card = cards.find((c) => c.id === id) || cards.find((c) => c.id === activeId) || cards[0];

  useEffect(() => {
    if (!id && card) router.replace(`/studio/designer?id=${card.id}`);
  }, [id, card, router]);

  useEffect(() => {
    if (card) setActive(card.id);
  }, [card, setActive]);

  if (!card) return (
    <div className="p-8">
      <p className="mb-4">No card selected.</p>
      <Button onClick={async () => { const c = await createCard(); router.push(`/studio/designer?id=${c.id}`); }}>+ Create Card</Button>
    </div>
  );

  const t = card.theme;
  const set = (patch: Partial<typeof card>) => updateCard(card.id, patch);
  const setTheme = (patch: Partial<typeof t>) => updateTheme(card.id, patch);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] h-screen">
      <aside className="border-r border-obsidian/10 dark:border-white/10 overflow-auto p-6 flex flex-col gap-5">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={() => undo(card.id)}><Undo2 size={16} /></Button>
          <Button size="sm" variant="ghost" onClick={() => redo(card.id)}><Redo2 size={16} /></Button>
          <Button size="sm" variant="ghost" onClick={() => downloadVCard(card)}><Download size={16} /> vCard</Button>
          <Button size="sm" variant="ghost" onClick={() => { const tpl = templates.find((x) => x.id === card.templateId); if (tpl) { updateTheme(card.id, tpl.preview); toast.success("Theme reset"); } }}><RotateCcw size={16} /></Button>
        </div>

        <section>
          <h3 className="font-serif text-xl mb-3">Content</h3>
          <Field label="Name"><Input value={card.name} onChange={(e) => set({ name: e.target.value })} /></Field>
          <Field label="Title"><Input value={card.title} onChange={(e) => set({ title: e.target.value })} /></Field>
          <Field label="Company"><Input value={card.company} onChange={(e) => set({ company: e.target.value })} /></Field>
          <Field label="Bio"><Textarea value={card.bio} onChange={(e) => set({ bio: e.target.value })} /></Field>
          <Field label="Phone"><Input value={card.phone} onChange={(e) => set({ phone: e.target.value })} /></Field>
          <Field label="Email"><Input value={card.email} onChange={(e) => set({ email: e.target.value })} /></Field>
          <Field label="Website"><Input value={card.website} onChange={(e) => set({ website: e.target.value })} /></Field>
          <Field label="Location"><Input value={card.location} onChange={(e) => set({ location: e.target.value })} /></Field>
          <Field label="Slug"><Input value={card.slug} onChange={(e) => set({ slug: e.target.value.replace(/[^a-z0-9-]/gi, "-").toLowerCase() })} /></Field>
        </section>

        <section>
          <h3 className="font-serif text-xl mb-3">Avatar</h3>
          <input type="file" accept="image/*" onChange={(e) => {
            const f = e.target.files?.[0]; if (!f) return;
            if (f.size > 2 * 1024 * 1024) { toast.error("Max 2MB"); return; }
            const r = new FileReader();
            r.onload = () => set({ avatar: String(r.result) });
            r.readAsDataURL(f);
          }} />
        </section>

        <section>
          <h3 className="font-serif text-xl mb-3">Theme</h3>
          <div className="grid grid-cols-2 gap-2">
            <ColorField label="Background" value={t.bg} onChange={(v) => setTheme({ bg: v })} />
            <ColorField label="Surface" value={t.surface} onChange={(v) => setTheme({ surface: v })} />
            <ColorField label="Primary" value={t.primary} onChange={(v) => setTheme({ primary: v })} />
            <ColorField label="Accent" value={t.accent} onChange={(v) => setTheme({ accent: v })} />
            <ColorField label="Text" value={t.text} onChange={(v) => setTheme({ text: v })} />
            <ColorField label="Muted" value={t.muted} onChange={(v) => setTheme({ muted: v })} />
          </div>
          <Field label="Radius">
            <input type="range" min={0} max={40} value={t.radius} onChange={(e) => setTheme({ radius: +e.target.value })} className="w-full" />
          </Field>
          <Field label="Heading Font">
            <select value={t.fontHeading} onChange={(e) => setTheme({ fontHeading: e.target.value as "sans"|"serif"|"mono" })} className="w-full p-2 rounded-lg border border-obsidian/15 dark:border-white/15 bg-white dark:bg-white/5">
              <option value="sans">Sans</option><option value="serif">Serif</option><option value="mono">Mono</option>
            </select>
          </Field>
          <Field label="Align">
            <select value={t.align} onChange={(e) => setTheme({ align: e.target.value as "left"|"center" })} className="w-full p-2 rounded-lg border border-obsidian/15 dark:border-white/15 bg-white dark:bg-white/5">
              <option value="left">Left</option><option value="center">Center</option>
            </select>
          </Field>
          <Field label="Layout">
            <select value={t.layout} onChange={(e) => setTheme({ layout: e.target.value as "vertical"|"horizontal"|"hero" })} className="w-full p-2 rounded-lg border border-obsidian/15 dark:border-white/15 bg-white dark:bg-white/5">
              <option value="vertical">Vertical</option><option value="horizontal">Horizontal</option><option value="hero">Hero</option>
            </select>
          </Field>
        </section>

        <section>
          <h3 className="font-serif text-xl mb-3">Template</h3>
          <div className="grid grid-cols-3 gap-2">
            {templates.map((tpl) => (
              <button key={tpl.id}
                onClick={() => { set({ templateId: tpl.id }); setTheme(tpl.preview); }}
                className={`p-2 rounded-lg border text-xs ${card.templateId === tpl.id ? "border-violet" : "border-obsidian/10 dark:border-white/10"}`}>
                <div className="h-10 rounded mb-1" style={{ background: tpl.preview.bg }} />
                {tpl.name}
              </button>
            ))}
          </div>
        </section>
      </aside>

      <div className="overflow-auto p-8 bg-obsidian/5 dark:bg-white/5">
        <div className="max-w-md mx-auto">
          <CardPreview card={card} interactive />
          <div className="mt-4 text-center text-xs text-slate">Live Preview — changes update instantly</div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="mb-3"><Label>{label}</Label>{children}</div>;
}
function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <Label>{label}</Label>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="w-full h-9 rounded-lg border border-obsidian/15 cursor-pointer" />
    </div>
  );
}

export default function DesignerPage() {
  return <Suspense fallback={<div className="p-8">Loading...</div>}><DesignerInner /></Suspense>;
}
