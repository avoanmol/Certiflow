import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
export const club = pgTable("club", {
   id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
   name: text("name").notNull(),
   description: text("description"),
   ownerId: text("owner_id").notNull(), // references auth user id
   createdAt: timestamp("created_at").defaultNow().notNull(),
});
  