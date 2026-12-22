import { create } from "zustand";
import { db, uid, logEvent } from "@/lib/database/db";
import type { DigitalCard, CardTheme } from "@/types";

export const defaultTheme: CardTheme = {
  bg: "#171719", surface: "#1F1F22", primary: "#7965E8",
  accent: "#D8CBB9", text: "#F8F7F4", muted: "#C6C7CC",
  fontHeading: "serif", fontBody: "sans", radius: 20,
  shadow: "md", align: "left", layout: "vertical",
};

export function createEmptyCard(overrides: Partial<DigitalCard> = {}): DigitalCard {
  const now = Date.now();
  const base: DigitalCard = {
    id: uid("card"),
    slug: `card-${Math.random().toString(36).slice(2, 8)}`,
    name: "Ismingiz", title: "Kasbingiz", company: "Kompaniya",
    avatar: "", logo: "", bio: "Qisqa tavsif...",
    phone: "+998 90 123 45 67", email: "email@example.com",
    website: "https://example.com", location: "Toshkent, Uzbekistan", address: "",
    socials: [], cardType: "personal", templateId: "executive",
    theme: { ...defaultTheme },
    visibleFields: ["name", "title", "company", "bio", "phone", "email", "website", "location"],
    favorite: false, archived: false, isDefault: false,
    createdAt: now, updatedAt: now,
  };
  return { ...base, ...overrides };
}

interface CardStore {
  cards: DigitalCard[];
  activeId: string | null;
  undoStack: DigitalCard[];
  redoStack: DigitalCard[];
  loadCards: () => Promise<void>;
  createCard: (partial?: Partial<DigitalCard>) => Promise<DigitalCard>;
  updateCard: (id: string, patch: Partial<DigitalCard>) => Promise<void>;
  updateTheme: (id: string, patch: Partial<CardTheme>) => Promise<void>;
  duplicateCard: (id: string) => Promise<DigitalCard | null>;
  deleteCard: (id: string) => Promise<void>;
  setActive: (id: string | null) => void;
  undo: (id: string) => void;
  redo: (id: string) => void;
  resetTheme: (id: string, theme: CardTheme) => void;
}

export const useCardStore = create<CardStore>((set, get) => ({
  cards: [], activeId: null, undoStack: [], redoStack: [],

  loadCards: async () => {
    const cards = await db.cards.toArray();
    set({ cards: cards.sort((a, b) => b.updatedAt - a.updatedAt) });
  },

  createCard: async (partial) => {
    const card = createEmptyCard(partial);
    await db.cards.add(card);
    await logEvent("card_created", `Card: ${card.name}`, card.id);
    set((s) => ({ cards: [card, ...s.cards] }));
    return card;
  },

  updateCard: async (id, patch) => {
    const prev = get().cards.find((c) => c.id === id);
    if (prev) set((s) => ({ undoStack: [...s.undoStack.slice(-30), prev], redoStack: [] }));
    await db.cards.update(id, { ...patch, updatedAt: Date.now() });
    set((s) => ({
      cards: s.cards.map((c) => (c.id === id ? { ...c, ...patch, updatedAt: Date.now() } : c)),
    }));
  },

  updateTheme: async (id, patch) => {
    const card = get().cards.find((c) => c.id === id);
    if (!card) return;
    await get().updateCard(id, { theme: { ...card.theme, ...patch } });
  },

  duplicateCard: async (id) => {
    const card = get().cards.find((c) => c.id === id);
    if (!card) return null;
    const copy: DigitalCard = {
      ...card, id: uid("card"),
      slug: `${card.slug}-copy-${Math.random().toString(36).slice(2, 5)}`,
      name: `${card.name} (copy)`, isDefault: false,
      createdAt: Date.now(), updatedAt: Date.now(),
    };
    await db.cards.add(copy);
    set((s) => ({ cards: [copy, ...s.cards] }));
    return copy;
  },

  deleteCard: async (id) => {
    await db.cards.delete(id);
    set((s) => ({ cards: s.cards.filter((c) => c.id !== id) }));
  },

  setActive: (id) => set({ activeId: id }),

  undo: (id) => {
    const { undoStack, redoStack } = get();
    const prev = undoStack[undoStack.length - 1];
    if (!prev) return;
    const current = get().cards.find((c) => c.id === id);
    set({
      cards: get().cards.map((c) => (c.id === id ? prev : c)),
      undoStack: undoStack.slice(0, -1),
      redoStack: current ? [...redoStack, current] : redoStack,
    });
    db.cards.put(prev);
  },

  redo: (id) => {
    const { undoStack, redoStack } = get();
    const next = redoStack[redoStack.length - 1];
    if (!next) return;
    const current = get().cards.find((c) => c.id === id);
    set({
      cards: get().cards.map((c) => (c.id === id ? next : c)),
      redoStack: redoStack.slice(0, -1),
      undoStack: current ? [...undoStack, current] : undoStack,
    });
    db.cards.put(next);
  },

  resetTheme: async (id, theme) => { await get().updateTheme(id, theme); },
}));
