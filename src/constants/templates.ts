import type { CardTemplate } from "@/types";
import { defaultTheme } from "@/stores/useCardStore";

const T = (o: Partial<typeof defaultTheme>) => ({ ...defaultTheme, ...o });

export const templates: CardTemplate[] = [
  { id: "executive",   name: "The Executive",    category: "Executive",      preview: T({ bg: "#171719", surface: "#1F1F22", primary: "#D8CBB9", text: "#F8F7F4", fontHeading: "serif" }) },
  { id: "minimal",     name: "The Minimalist",   category: "Minimal",        preview: T({ bg: "#FFFFFF", surface: "#F8F7F4", primary: "#171719", accent: "#7965E8", text: "#171719", muted: "#64656D", fontHeading: "sans" }) },
  { id: "creative",    name: "Creative Studio",  category: "Creative",       preview: T({ bg: "#1A0E2E", surface: "#2A1A44", primary: "#E879F9", accent: "#7965E8", text: "#FFFFFF", layout: "hero" }) },
  { id: "tech",        name: "Tech Identity",    category: "Technology",     preview: T({ bg: "#0B1220", surface: "#111B2E", primary: "#38BDF8", accent: "#22D3EE", text: "#E2E8F0", fontHeading: "mono", fontBody: "mono" }) },
  { id: "atelier",     name: "Atelier",          category: "Luxury",         preview: T({ bg: "#F5F0E8", surface: "#EADFCF", primary: "#8B6F47", accent: "#C9A87C", text: "#2B2118", muted: "#7A6A55", fontHeading: "serif" }) },
  { id: "corporate",   name: "Corporate Grid",   category: "Corporate",      preview: T({ bg: "#FFFFFF", surface: "#F1F5F9", primary: "#0F172A", accent: "#2563EB", text: "#0F172A", muted: "#64748B" }) },
  { id: "photographer",name: "The Photographer", category: "Photography",    preview: T({ bg: "#0A0A0A", surface: "#1A1A1A", primary: "#FFFFFF", accent: "#F59E0B", text: "#FFFFFF", layout: "hero" }) },
  { id: "founder",     name: "Founder",          category: "Personal Brand", preview: T({ bg: "#0F172A", surface: "#1E293B", primary: "#F97316", accent: "#FB923C", text: "#F8FAFC" }) },
  { id: "freelancer",  name: "Freelancer",       category: "Freelancer",     preview: T({ bg: "#F8F7F4", surface: "#FFFFFF", primary: "#7965E8", accent: "#3D9A76", text: "#171719", muted: "#64656D" }) },
  { id: "agency",      name: "Agency",           category: "Agency",         preview: T({ bg: "#171719", surface: "#232326", primary: "#FACC15", accent: "#7965E8", text: "#FFFFFF" }) },
  { id: "event",       name: "Event Networking", category: "Personal Brand", preview: T({ bg: "#312E81", surface: "#4338CA", primary: "#FBBF24", accent: "#F472B6", text: "#FFFFFF" }) },
  { id: "resume",      name: "Digital Resume",   category: "Corporate",      preview: T({ bg: "#FFFFFF", surface: "#F8FAFC", primary: "#171719", accent: "#0EA5E9", text: "#171719", muted: "#64748B" }) },
  { id: "neon",        name: "Neon Night",       category: "Creative",       preview: T({ bg: "#0A0A12", surface: "#141422", primary: "#22D3EE", accent: "#A78BFA", text: "#F0F0FF" }) },
  { id: "paper",       name: "Paper",            category: "Minimal",        preview: T({ bg: "#FAF9F6", surface: "#FFFFFF", primary: "#1C1917", accent: "#D97706", text: "#1C1917", muted: "#78716C", radius: 8, shadow: "sm" }) },
  { id: "luxury",      name: "Luxury Gold",      category: "Luxury",         preview: T({ bg: "#0C0A09", surface: "#1C1917", primary: "#D4AF37", accent: "#F5D27A", text: "#FAFAF9", fontHeading: "serif" }) },
  { id: "gradient",    name: "Violet Gradient",  category: "Creative",       preview: T({ bg: "#1E1B4B", surface: "#312E81", primary: "#C4B5FD", accent: "#F0ABFC", text: "#FAF5FF" }) },
];
