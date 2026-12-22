"use client";
import { useState, useEffect } from "react";
import { generateQRDataURL, downloadQRPNG, downloadQRSVG, defaultQROptions } from "@/lib/qr/generate";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { useCardStore } from "@/stores/useCardStore";
import { logEvent } from "@/lib/database/db";
import { toast } from "sonner";

export default function QRStudio() {
  const { cards } = useCardStore();
  const [text, setText] = useState("");
  const [opt, setOpt] = useState(defaultQROptions);
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (text) generateQRDataURL(text, opt).then(setUrl).catch(() => setUrl(""));
  }, [text, opt]);

  return (
    <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h1 className="font-serif text-4xl font-bold mb-2">QR Studio</h1>
        <p className="text-slate text-sm mb-6">Generate real QR codes.</p>

        <div className="mb-4">
          <Label>Content Type</Label>
          <select className="w-full p-2 rounded-lg border border-obsidian/15 dark:border-white/15 bg-white dark:bg-white/5 mb-2"
            onChange={(e) => {
              const card = cards[0];
              if (!card) return;
              const map: Record<string, string> = {
                url: typeof window !== "undefined" ? `${window.location.origin}/card/${card.slug}` : "",
                phone: `tel:${card.phone}`,
                email: `mailto:${card.email}`,
                website: card.website,
                wifi: `WIFI:T:WPA;S:MyWifi;P:password123;;`,
              };
              setText(map[e.target.value] || "");
            }}>
            <option value="url">Card URL</option>
            <option value="phone">Phone</option>
            <option value="email">Email</option>
            <option value="website">Website</option>
            <option value="wifi">Wi-Fi</option>
          </select>
          <Label>Or Custom Text</Label>
          <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Enter text..." />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div><Label>FG</Label><input type="color" value={opt.fg} onChange={(e) => setOpt({ ...opt, fg: e.target.value })} className="w-full h-10 rounded" /></div>
          <div><Label>BG</Label><input type="color" value={opt.bg} onChange={(e) => setOpt({ ...opt, bg: e.target.value })} className="w-full h-10 rounded" /></div>
        </div>
        <div className="mb-4"><Label>Size ({opt.size}px)</Label><input type="range" min={128} max={640} value={opt.size} onChange={(e) => setOpt({ ...opt, size: +e.target.value })} className="w-full" /></div>
        <div className="flex gap-2">
          <Button onClick={() => { if (!text) return toast.error("Enter text"); downloadQRPNG(text, opt); logEvent("qr_generated", "QR PNG"); toast.success("PNG downloaded"); }}>Download PNG</Button>
          <Button variant="secondary" onClick={() => { if (!text) return toast.error("Enter text"); downloadQRSVG(text, opt); toast.success("SVG downloaded"); }}>Download SVG</Button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10">
        {url ? <img src={url} alt="QR" className="max-w-full" /> : <p className="text-slate">Enter content to preview</p>}
      </div>
    </div>
  );
}
