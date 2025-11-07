import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const carriers = pgTable("carriers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  logisticsType: text("logistics_type").notNull(),
  marketLocation: text("market_location").notNull(),
  feedFrequency: text("feed_frequency"),
  
  // KPIs in order of prioritization
  volume: integer("volume"),
  feedbackRate: decimal("feedback_rate", { precision: 5, scale: 2 }),
  serviceProviderReliability: decimal("service_provider_reliability", { precision: 5, scale: 2 }),
  missedLoadings: integer("missed_loadings"),
  spotFreightCarrier: text("spot_freight_carrier"),
  nonConformitiesY1: integer("non_conformities_y1"),
  nonConformitiesY7: integer("non_conformities_y7"),
  serviceTeams: integer("service_teams"),
  ods: integer("ods"),
  exportPercentage: decimal("export_percentage", { precision: 5, scale: 2 }),
  thermoPercentage: decimal("thermo_percentage", { precision: 5, scale: 2 }),
  adrPercentage: decimal("adr_percentage", { precision: 5, scale: 2 }),
  multiModalPercentage: decimal("multi_modal_percentage", { precision: 5, scale: 2 }),
  etaCompleteness: decimal("eta_completeness", { precision: 5, scale: 2 }),
  
  // Overall metrics
  overallScore: decimal("overall_score", { precision: 5, scale: 2 }),
  compliance: text("compliance"),
  tier: text("tier"),
});

export const insertCarrierSchema = createInsertSchema(carriers).omit({
  id: true,
});

export type InsertCarrier = z.infer<typeof insertCarrierSchema>;
export type Carrier = typeof carriers.$inferSelect;
