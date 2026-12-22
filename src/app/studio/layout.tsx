"use client";
import { StudioSidebar } from "@/components/layout/StudioSidebar";
import { useEffect } from "react";
import { useCardStore } from "@/stores/useCardStore";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  const loadCards = useCardStore((s) => s.loadCards);
  useEffect(() => { loadCards(); }, [loadCards]);
  return (
    <div className="min-h-screen flex bg-porcelain dark:bg-obsidian">
      <StudioSidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
