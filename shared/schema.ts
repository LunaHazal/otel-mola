import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const reservations = pgTable("reservations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  packageType: text("package_type").notNull(),
  checkinDate: text("checkin_date").notNull(),
  checkoutDate: text("checkout_date").notNull(),
  adultCount: integer("adult_count").notNull(),
  childCount: integer("child_count").notNull(),
  roomType: text("room_type").notNull(),
  totalPrice: integer("total_price").notNull(),
  customerName: text("customer_name"),
  customerEmail: text("customer_email"),
  customerPhone: text("customer_phone"),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertReservationSchema = createInsertSchema(reservations).pick({
  packageType: true,
  checkinDate: true,
  checkoutDate: true,
  adultCount: true,
  childCount: true,
  roomType: true,
  totalPrice: true,
  customerName: true,
  customerEmail: true,
  customerPhone: true,
});

export type InsertReservation = z.infer<typeof insertReservationSchema>;
export type Reservation = typeof reservations.$inferSelect;
