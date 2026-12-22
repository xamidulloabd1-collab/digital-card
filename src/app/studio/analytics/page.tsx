"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/database/db";
import type { ActivityEvent } from "@/types";

export default function AnalyticsPage() {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  useEffect(() => { db.activities.orderBy("timestamp").reverse().limit(100).toArray().then(setEvents); }, []);

  const counts = events.reduce((acc, e) => { acc[e.type] = (acc[e.type] || 0) + 1; return acc; }, {} as Record<string, number>);

  return (
    <div className="p-8">
      <h1 className="font-serif text-4xl font-bold mb-2">Analytics</h1>
      <p className="text-slate text-sm mb-8">Local events only — not internet-wide analytics.</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {Object.entries(counts).map(([k, v]) => (
          <div key={k} className="p-5 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10">
            <div className="text-3xl font-bold">{v}</div>
            <div className="text-xs text-slate uppercase">{k.replace(/_/g, " ")}</div>
          </div>
        ))}
      </div>
      <h2 className="font-serif text-2xl mb-4">Activity Timeline</h2>
      <div className="flex flex-col gap-2">
        {events.map((e) => (
          <div key={e.id} className="p-3 rounded-xl bg-white dark:bg-white/5 border border-obsidian/10 text-sm flex justify-between">
            <span>{e.label}</span>
            <span className="text-xs text-slate">{new Date(e.timestamp).toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
