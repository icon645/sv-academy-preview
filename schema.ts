import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  fullName: varchar("full_name", { length: 120 }).notNull(),
  mobile: varchar("mobile", { length: 30 }).notNull(),
  email: varchar("email", { length: 180 }).notNull(),
  course: varchar("course", { length: 160 }).notNull(),
  learningMode: varchar("learning_mode", { length: 40 }).notNull(),
  message: text("message").notNull().default(""),
  source: varchar("source", { length: 40 }).notNull().default("website"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Enquiry = typeof enquiries.$inferSelect;
export type NewEnquiry = typeof enquiries.$inferInsert;