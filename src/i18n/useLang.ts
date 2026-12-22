"use client";
import { create } from "zustand";
import type { Lang } from "./translations";
import { translations } from "./translations";

interface LangStore {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

export const useLang = create<LangStore>((set, get) => ({
  lang: "uz",
  setLang: (lang) => {
    if (typeof window !== "undefined") localStorage.setItem("lang", lang);
    set({ lang });
  },
  t: (key) => translations[get().lang][key] || key,
}));
