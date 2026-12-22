import Dexie, { Table } from "dexie";
import type { DigitalCard, Contact, ActivityEvent, ProfileSection, PortfolioBlock } from "@/types";

export class DigitalCardDB extends Dexie {
  cards!: Table<DigitalCard, string>;
  contacts!: Table<Contact, string>;
  activities!: Table<ActivityEvent, string>;
  sections!: Table<ProfileSection & { cardId: string }, string>;
  blocks!: Table<PortfolioBlock & { cardId: string }, string>;

  constructor() {
    super("digitalcard_db");
    this.version(1).stores({
      cards: "id, slug, name, createdAt, updatedAt, favorite, archived",
      contacts: "id, name, email, favorite, createdAt",
      activities: "id, type, cardId, timestamp",
      sections: "id, cardId, order",
      blocks: "id, cardId, order",
    });
  }
}
export const db = new DigitalCardDB();
export function uid(prefix = "id"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
export async function logEvent(type: ActivityEvent["type"], label: string, cardId?: string) {
  await db.activities.add({ id: uid("evt"), type, label, cardId, timestamp: Date.now() });
}
