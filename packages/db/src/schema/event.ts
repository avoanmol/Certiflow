import { pgTable, text, timestamp, pgEnum, date } from "drizzle-orm/pg-core";
import { club } from "./club";

export const eventStatusEnum = pgEnum("event_status", ["draft", "final"]);

export const event = pgTable("event", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  clubId: text("club_id")
    .references(() => club.id, { onDelete: "cascade" })
    .notNull(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(), // e.g. "TECHFEST" — used by Dev 3's cert-id-generation
  date: date("date").notNull(),
  venue: text("venue"),
  description: text("description"),
  type: text("type"),
  status: eventStatusEnum("status").default("draft").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});