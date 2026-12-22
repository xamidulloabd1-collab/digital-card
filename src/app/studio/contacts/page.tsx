"use client";
import { useEffect, useState } from "react";
import { db, uid } from "@/lib/database/db";
import type { Contact } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { Trash2, Star, Download, Upload } from "lucide-react";
import Papa from "papaparse";
import { toast } from "sonner";

export default function ContactsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", title: "" });

  async function load() { setContacts(await db.contacts.orderBy("createdAt").reverse().toArray()); }
  useEffect(() => { load(); }, []);

  async function add() {
    if (!form.name) return toast.error("Name required");
    const c: Contact = { id: uid("cnt"), ...form, website: "", tags: [], notes: "", favorite: false, createdAt: Date.now() };
    await db.contacts.add(c);
    setForm({ name: "", email: "", phone: "", company: "", title: "" });
    load(); toast.success("Contact added");
  }
  async function del(id: string) { await db.contacts.delete(id); load(); }
  async function toggleFav(c: Contact) { await db.contacts.update(c.id, { favorite: !c.favorite }); load(); }
  function exportCSV() {
    const csv = Papa.unparse(contacts);
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "contacts.csv"; a.click();
  }
  function importCSV(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return;
    Papa.parse(f, { header: true, complete: async (r) => {
      for (const row of r.data as any[]) {
        if (!row.name) continue;
        await db.contacts.add({ id: uid("cnt"), name: row.name, email: row.email || "", phone: row.phone || "", company: row.company || "", title: row.title || "", website: row.website || "", tags: [], notes: row.notes || "", favorite: false, createdAt: Date.now() });
      }
      load(); toast.success("Imported");
    }});
  }

  const filtered = contacts.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8">
      <div className="flex justify-between mb-6">
        <h1 className="font-serif text-4xl font-bold">Contact Book</h1>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={exportCSV}><Download size={16} /> CSV</Button>
          <label className="cursor-pointer px-4 py-2.5 rounded-xl bg-obsidian/5 text-sm inline-flex items-center gap-2">
            <Upload size={16} /> Import <input type="file" accept=".csv" className="hidden" onChange={importCSV} />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8">
        <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-obsidian/10">
          <h3 className="font-serif text-xl mb-4">Add Contact</h3>
          <div className="mb-3"><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></div>
          <div className="mb-3"><Label>Email</Label><Input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="mb-3"><Label>Phone</Label><Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></div>
          <div className="mb-3"><Label>Company</Label><Input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} /></div>
          <div className="mb-3"><Label>Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <Button onClick={add} className="w-full">Add</Button>
        </div>

        <div>
          <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="mb-4" />
          <div className="flex flex-col gap-2">
            {filtered.map((c) => (
              <div key={c.id} className="p-4 rounded-xl bg-white dark:bg-white/5 border border-obsidian/10 dark:border-white/10 flex justify-between items-center">
                <div>
                  <div className="font-semibold">{c.name} {c.favorite && "⭐"}</div>
                  <div className="text-xs text-slate">{c.title} · {c.company}</div>
                  <div className="text-xs text-slate">{c.email} · {c.phone}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => toggleFav(c)} className="p-2"><Star size={16} className={c.favorite ? "fill-violet text-violet" : ""} /></button>
                  <button onClick={() => del(c.id)} className="p-2 text-red-600"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && <p className="text-slate text-sm">No contacts</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
