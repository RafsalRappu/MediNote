import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  boolean,
  real,
} from "drizzle-orm/pg-core";

export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const patients = pgTable("patients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull().default(""),
  bloodGroup: text("blood_group").notNull().default(""),
  address: text("address").notNull().default(""),
  allergies: text("allergies").notNull().default(""),
  chronicConditions: text("chronic_conditions").notNull().default(""),
  currentMedications: text("current_medications").notNull().default(""),
  pastSurgeries: text("past_surgeries").notNull().default(""),
  familyHistory: text("family_history").notNull().default(""),
  emergencyContactName: text("emergency_contact_name").notNull().default(""),
  emergencyContactPhone: text("emergency_contact_phone").notNull().default(""),
  notes: text("notes").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const visits = pgTable("visits", {
  id: serial("id").primaryKey(),
  patientId: integer("patient_id")
    .notNull()
    .references(() => patients.id, { onDelete: "cascade" }),
  visitDate: timestamp("visit_date").defaultNow().notNull(),
  visitType: text("visit_type").notNull(),
  complaint: text("complaint").notNull(),
  bpSystolic: integer("bp_systolic"),
  bpDiastolic: integer("bp_diastolic"),
  pulse: integer("pulse"),
  spo2: integer("spo2"),
  temperature: real("temperature"),
  respiratoryRate: integer("respiratory_rate"),
  weight: real("weight"),
  height: real("height"),
  diagnosis: text("diagnosis").notNull().default(""),
  prescription: text("prescription").notNull().default(""),
  followUpDate: text("follow_up_date").notNull().default(""),
  consultationFee: integer("consultation_fee").notNull().default(0),
  feeWaived: boolean("fee_waived").notNull().default(false),
  paymentMode: text("payment_mode").notNull().default(""),
  feeValidUntil: timestamp("fee_valid_until"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
