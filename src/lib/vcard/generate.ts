import type { DigitalCard } from "@/types";
function esc(v: string): string {
  return (v || "").replace(/([\\,;])/g, "\\$1").replace(/\n/g, "\\n");
}
export function generateVCard(card: DigitalCard): string {
  const lines = [
    "BEGIN:VCARD", "VERSION:3.0",
    `FN:${esc(card.name)}`, `N:${esc(card.name)};;;;`,
    card.company ? `ORG:${esc(card.company)}` : "",
    card.title ? `TITLE:${esc(card.title)}` : "",
    card.phone ? `TEL;TYPE=CELL:${esc(card.phone)}` : "",
    card.email ? `EMAIL:${esc(card.email)}` : "",
    card.website ? `URL:${esc(card.website)}` : "",
    card.address ? `ADR;TYPE=WORK:;;${esc(card.address)};;;;` : "",
    card.bio ? `NOTE:${esc(card.bio)}` : "",
    "END:VCARD",
  ].filter(Boolean);
  return lines.join("\r\n");
}
export function downloadVCard(card: DigitalCard) {
  const vcf = generateVCard(card);
  const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `${card.slug || "contact"}.vcf`; a.click();
  URL.revokeObjectURL(url);
}
