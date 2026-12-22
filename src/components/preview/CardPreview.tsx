"use client";
import type { DigitalCard } from "@/types";
import { safeHref, telHref, mailHref } from "@/lib/validation/url";
import { Phone, Mail, Globe, MapPin } from "lucide-react";

const shadowMap = { none: "", sm: "shadow-sm", md: "shadow-xl", lg: "shadow-2xl" };

export function CardPreview({ card, interactive = false }: { card: DigitalCard; interactive?: boolean }) {
  const t = card.theme;
  const fontHeading = t.fontHeading === "serif" ? "font-serif" : t.fontHeading === "mono" ? "font-mono" : "";
  const alignCls = t.align === "center" ? "text-center items-center" : "text-left items-start";
  const action = (href: string) => (interactive ? undefined : href);

  return (
    <div
      className={`w-full overflow-hidden ${shadowMap[t.shadow]}`}
      style={{
        background: t.bg, color: t.text, borderRadius: t.radius,
        fontFamily: t.fontBody === "serif" ? "Instrument Serif" : t.fontBody === "mono" ? "IBM Plex Mono" : "Manrope",
      }}
    >
      {card.avatar && t.layout !== "horizontal" && (
        <div className="w-full" style={{ background: t.surface }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={card.avatar} alt={card.name} className="w-full h-56 object-cover" />
        </div>
      )}
      <div className="p-6 flex flex-col gap-4" style={{ alignItems: t.align === "center" ? "center" : "stretch" }}>
        <div className={`flex flex-col gap-2 ${alignCls}`}>
          {card.avatar && t.layout === "horizontal" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.avatar} alt={card.name} className="w-20 h-20 rounded-full object-cover" />
          )}
          <h1 className={`text-2xl font-bold ${fontHeading}`} style={{ color: t.text }}>{card.name}</h1>
          {card.title && <p className="text-sm" style={{ color: t.primary }}>{card.title}</p>}
          {card.company && <p className="text-xs uppercase tracking-wider" style={{ color: t.muted }}>{card.company}</p>}
        </div>
        {card.bio && <p className="text-sm leading-relaxed" style={{ color: t.muted }}>{card.bio}</p>}
        <div className={`flex flex-col gap-2 w-full ${t.align === "center" ? "items-center" : ""}`}>
          {card.phone && (
            <a href={action(telHref(card.phone))} className="flex items-center gap-2 text-sm hover:opacity-80" style={{ color: t.text }}>
              <Phone size={14} style={{ color: t.accent }} /> {card.phone}
            </a>
          )}
          {card.email && (
            <a href={action(mailHref(card.email))} className="flex items-center gap-2 text-sm hover:opacity-80" style={{ color: t.text }}>
              <Mail size={14} style={{ color: t.accent }} /> {card.email}
            </a>
          )}
          {card.website && (
            <a href={action(safeHref(card.website))} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:opacity-80" style={{ color: t.text }}>
              <Globe size={14} style={{ color: t.accent }} /> {card.website.replace(/^https?:\/\//, "")}
            </a>
          )}
          {card.location && (
            <span className="flex items-center gap-2 text-sm" style={{ color: t.muted }}>
              <MapPin size={14} style={{ color: t.accent }} /> {card.location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
