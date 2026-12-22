"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { db } from "@/lib/database/db";
import { toast } from "sonner";

export default function SettingsPage() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    }
  }, []);

  function toggleDark() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  }

  async function exportAll() {
    const data = {
      cards: await db.cards.toArray(),
      contacts: await db.contacts.toArray(),
      activities: await db.activities.toArray(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "digitalcard-backup.json";
    a.click();
    toast.success("Backup exported");
  }

  async function wipe() {
    if (!confirm("Delete all data?")) return;
    await db.delete();
    location.reload();
  }

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="font-serif text-4xl font-bold mb-8">Settings</h1>
      <div className="flex flex-col gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10">
          <h3 className="font-serif text-xl mb-3">Theme</h3>
          <Button variant="secondary" onClick={toggleDark}>
            {dark ? "Switch to Light" : "Switch to Dark"}
          </Button>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10">
          <h3 className="font-serif text-xl mb-3">Backup</h3>
          <div className="flex gap-2">
            <Button onClick={exportAll}>Export JSON</Button>
            <Button variant="danger" onClick={wipe}>Wipe All Data</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
