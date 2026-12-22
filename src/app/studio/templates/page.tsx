"use client";
import { templates } from "@/constants/templates";
import { useCardStore } from "@/stores/useCardStore";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export default function TemplatesPage() {
  const { createCard } = useCardStore();
  const router = useRouter();

  async function use(tplId: string) {
    const tpl = templates.find((t) => t.id === tplId)!;
    const c = await createCard({ templateId: tpl.id, theme: tpl.preview });
    router.push(`/studio/designer?id=${c.id}`);
  }

  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold mb-2">Template Gallery</h1>
      <p className="text-slate text-sm mb-8">16 premium templates.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {templates.map((tpl) => (
          <div key={tpl.id} className="group cursor-pointer" onClick={() => use(tpl.id)}>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-obsidian/10 group-hover:border-violet transition p-6 flex flex-col justify-between"
              style={{ background: tpl.preview.bg, color: tpl.preview.text }}>
              <div>
                <div className="text-xs uppercase tracking-wider mb-2" style={{ color: tpl.preview.primary }}>{tpl.category}</div>
                <div className="font-serif text-2xl font-bold">{tpl.name}</div>
              </div>
              <div className="text-xs" style={{ color: tpl.preview.muted }}>Click to use →</div>
            </div>
            <div className="mt-2 text-sm font-medium text-center">{tpl.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
