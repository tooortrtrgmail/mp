import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const centres = pgTable("centres", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(),
  physicalAddress: text("physical_address").notNull(),
  telephone: text("telephone").notNull(),
  postLiteracyPrograms: text("post_literacy_programs").array(),
  academicQualifications: text("academic_qualifications").array(),
  skillsPrograms: text("skills_programs").array(),
});

export const programmes = pgTable("programmes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  category: text("category").notNull(),
  description: text("description").notNull(),
  admissionRequirements: text("admission_requirements").notNull(),
  duration: text("duration").notNull(),
  imageUrl: text("image_url"),
});

export const vacancies = pgTable("vacancies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  department: text("department").notNull(),
  closingDate: timestamp("closing_date").notNull(),
  requirements: text("requirements").notNull(),
  responsibilities: text("responsibilities").notNull(),
});

export const tenders = pgTable("tenders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tenderNumber: text("tender_number").notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  closingDate: timestamp("closing_date").notNull(),
  documentUrl: text("document_url"),
});

export const jobApplications = pgTable("job_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  vacancyId: varchar("vacancy_id").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  cvUrl: text("cv_url").notNull(),
  coverLetter: text("cover_letter"),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const vendorRegistrations = pgTable("vendor_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  registrationNumber: text("registration_number").notNull(),
  contactPerson: text("contact_person").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  servicesOffered: text("services_offered").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const studentRegistrations = pgTable("student_registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fullName: text("full_name").notNull(),
  idNumber: text("id_number").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  address: text("address").notNull(),
  programmeId: varchar("programme_id").notNull(),
  centreId: varchar("centre_id").notNull(),
  status: text("status").notNull().default("pending"),
  submittedAt: timestamp("submitted_at").defaultNow(),
});

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull(),
  fullName: text("full_name").notNull(),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const newsletters = pgTable("newsletters", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").defaultNow(),
});

export const insertCentreSchema = createInsertSchema(centres).omit({ id: true });
export const insertProgrammeSchema = createInsertSchema(programmes).omit({ id: true });
export const insertVacancySchema = createInsertSchema(vacancies).omit({ id: true });
export const insertTenderSchema = createInsertSchema(tenders).omit({ id: true });
export const insertJobApplicationSchema = createInsertSchema(jobApplications).omit({ id: true, submittedAt: true });
export const insertVendorRegistrationSchema = createInsertSchema(vendorRegistrations).omit({ id: true, submittedAt: true });
export const insertStudentRegistrationSchema = createInsertSchema(studentRegistrations).omit({ id: true, submittedAt: true, status: true });
export const insertNewsletterSchema = createInsertSchema(newsletters).omit({ id: true, subscribedAt: true });
export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });

export type Centre = typeof centres.$inferSelect;
export type Programme = typeof programmes.$inferSelect;
export type Vacancy = typeof vacancies.$inferSelect;
export type Tender = typeof tenders.$inferSelect;
export type JobApplication = typeof jobApplications.$inferSelect;
export type VendorRegistration = typeof vendorRegistrations.$inferSelect;
export type StudentRegistration = typeof studentRegistrations.$inferSelect;
export type Newsletter = typeof newsletters.$inferSelect;
export type User = typeof users.$inferSelect;

export type InsertCentre = z.infer<typeof insertCentreSchema>;
export type InsertProgramme = z.infer<typeof insertProgrammeSchema>;
export type InsertVacancy = z.infer<typeof insertVacancySchema>;
export type InsertTender = z.infer<typeof insertTenderSchema>;
export type InsertJobApplication = z.infer<typeof insertJobApplicationSchema>;
export type InsertVendorRegistration = z.infer<typeof insertVendorRegistrationSchema>;
export type InsertStudentRegistration = z.infer<typeof insertStudentRegistrationSchema>;
export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
