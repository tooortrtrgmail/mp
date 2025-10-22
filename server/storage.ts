import { 
  centres, programmes, vacancies, tenders, jobApplications, 
  vendorRegistrations, studentRegistrations, newsletters, users,
  type Centre, type Programme, type Vacancy, type Tender,
  type JobApplication, type VendorRegistration, type StudentRegistration, type Newsletter,
  type User, type InsertUser,
  type InsertCentre, type InsertProgramme, type InsertVacancy, type InsertTender,
  type InsertJobApplication, type InsertVendorRegistration, type InsertStudentRegistration,
  type InsertNewsletter
} from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and, or, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Centres
  getCentres(): Promise<Centre[]>;
  getCentre(id: string): Promise<Centre | undefined>;
  createCentre(centre: InsertCentre): Promise<Centre>;
  updateCentre(id: string, centre: Partial<InsertCentre>): Promise<Centre | undefined>;
  deleteCentre(id: string): Promise<void>;
  
  // Programmes
  getProgrammes(): Promise<Programme[]>;
  getProgramme(id: string): Promise<Programme | undefined>;
  createProgramme(programme: InsertProgramme): Promise<Programme>;
  updateProgramme(id: string, programme: Partial<InsertProgramme>): Promise<Programme | undefined>;
  deleteProgramme(id: string): Promise<void>;
  
  // Vacancies
  getVacancies(): Promise<Vacancy[]>;
  getVacancy(id: string): Promise<Vacancy | undefined>;
  createVacancy(vacancy: InsertVacancy): Promise<Vacancy>;
  updateVacancy(id: string, vacancy: Partial<InsertVacancy>): Promise<Vacancy | undefined>;
  deleteVacancy(id: string): Promise<void>;
  
  // Tenders
  getTenders(): Promise<Tender[]>;
  getTender(id: string): Promise<Tender | undefined>;
  createTender(tender: InsertTender): Promise<Tender>;
  updateTender(id: string, tender: Partial<InsertTender>): Promise<Tender | undefined>;
  deleteTender(id: string): Promise<void>;
  
  // Job Applications
  getJobApplications(vacancyId?: string): Promise<JobApplication[]>;
  getJobApplication(id: string): Promise<JobApplication | undefined>;
  createJobApplication(application: InsertJobApplication): Promise<JobApplication>;
  
  // Vendor Registrations
  getVendorRegistrations(): Promise<VendorRegistration[]>;
  getVendorRegistration(id: string): Promise<VendorRegistration | undefined>;
  createVendorRegistration(registration: InsertVendorRegistration): Promise<VendorRegistration>;
  
  // Student Registrations
  getStudentRegistrations(): Promise<StudentRegistration[]>;
  getStudentRegistration(id: string): Promise<StudentRegistration | undefined>;
  createStudentRegistration(registration: InsertStudentRegistration): Promise<StudentRegistration>;
  updateStudentRegistrationStatus(id: string, status: string): Promise<StudentRegistration | undefined>;
  
  // Newsletter
  createNewsletterSubscription(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletterSubscriptions(): Promise<Newsletter[]>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Centres
  async getCentres(): Promise<Centre[]> {
    return await db.select().from(centres);
  }

  async getCentre(id: string): Promise<Centre | undefined> {
    const [centre] = await db.select().from(centres).where(eq(centres.id, id));
    return centre || undefined;
  }

  async createCentre(insertCentre: InsertCentre): Promise<Centre> {
    const [centre] = await db.insert(centres).values(insertCentre).returning();
    return centre;
  }

  async updateCentre(id: string, updateData: Partial<InsertCentre>): Promise<Centre | undefined> {
    const [centre] = await db.update(centres).set(updateData).where(eq(centres.id, id)).returning();
    return centre || undefined;
  }

  async deleteCentre(id: string): Promise<void> {
    await db.delete(centres).where(eq(centres.id, id));
  }

  // Programmes
  async getProgrammes(): Promise<Programme[]> {
    return await db.select().from(programmes);
  }

  async getProgramme(id: string): Promise<Programme | undefined> {
    const [programme] = await db.select().from(programmes).where(eq(programmes.id, id));
    return programme || undefined;
  }

  async createProgramme(insertProgramme: InsertProgramme): Promise<Programme> {
    const [programme] = await db.insert(programmes).values(insertProgramme).returning();
    return programme;
  }

  async updateProgramme(id: string, updateData: Partial<InsertProgramme>): Promise<Programme | undefined> {
    const [programme] = await db.update(programmes).set(updateData).where(eq(programmes.id, id)).returning();
    return programme || undefined;
  }

  async deleteProgramme(id: string): Promise<void> {
    await db.delete(programmes).where(eq(programmes.id, id));
  }

  // Vacancies
  async getVacancies(): Promise<Vacancy[]> {
    return await db.select().from(vacancies).orderBy(desc(vacancies.closingDate));
  }

  async getVacancy(id: string): Promise<Vacancy | undefined> {
    const [vacancy] = await db.select().from(vacancies).where(eq(vacancies.id, id));
    return vacancy || undefined;
  }

  async createVacancy(insertVacancy: InsertVacancy): Promise<Vacancy> {
    const [vacancy] = await db.insert(vacancies).values(insertVacancy).returning();
    return vacancy;
  }

  async updateVacancy(id: string, updateData: Partial<InsertVacancy>): Promise<Vacancy | undefined> {
    const [vacancy] = await db.update(vacancies).set(updateData).where(eq(vacancies.id, id)).returning();
    return vacancy || undefined;
  }

  async deleteVacancy(id: string): Promise<void> {
    await db.delete(vacancies).where(eq(vacancies.id, id));
  }

  // Tenders
  async getTenders(): Promise<Tender[]> {
    return await db.select().from(tenders).orderBy(desc(tenders.closingDate));
  }

  async getTender(id: string): Promise<Tender | undefined> {
    const [tender] = await db.select().from(tenders).where(eq(tenders.id, id));
    return tender || undefined;
  }

  async createTender(insertTender: InsertTender): Promise<Tender> {
    const [tender] = await db.insert(tenders).values(insertTender).returning();
    return tender;
  }

  async updateTender(id: string, updateData: Partial<InsertTender>): Promise<Tender | undefined> {
    const [tender] = await db.update(tenders).set(updateData).where(eq(tenders.id, id)).returning();
    return tender || undefined;
  }

  async deleteTender(id: string): Promise<void> {
    await db.delete(tenders).where(eq(tenders.id, id));
  }

  // Job Applications
  async getJobApplications(vacancyId?: string): Promise<JobApplication[]> {
    if (vacancyId) {
      return await db.select().from(jobApplications).where(eq(jobApplications.vacancyId, vacancyId)).orderBy(desc(jobApplications.submittedAt));
    }
    return await db.select().from(jobApplications).orderBy(desc(jobApplications.submittedAt));
  }

  async getJobApplication(id: string): Promise<JobApplication | undefined> {
    const [application] = await db.select().from(jobApplications).where(eq(jobApplications.id, id));
    return application || undefined;
  }

  async createJobApplication(insertApplication: InsertJobApplication): Promise<JobApplication> {
    const [application] = await db.insert(jobApplications).values(insertApplication).returning();
    return application;
  }

  // Vendor Registrations
  async getVendorRegistrations(): Promise<VendorRegistration[]> {
    return await db.select().from(vendorRegistrations).orderBy(desc(vendorRegistrations.submittedAt));
  }

  async getVendorRegistration(id: string): Promise<VendorRegistration | undefined> {
    const [registration] = await db.select().from(vendorRegistrations).where(eq(vendorRegistrations.id, id));
    return registration || undefined;
  }

  async createVendorRegistration(insertRegistration: InsertVendorRegistration): Promise<VendorRegistration> {
    const [registration] = await db.insert(vendorRegistrations).values(insertRegistration).returning();
    return registration;
  }

  // Student Registrations
  async getStudentRegistrations(): Promise<StudentRegistration[]> {
    return await db.select().from(studentRegistrations).orderBy(desc(studentRegistrations.submittedAt));
  }

  async getStudentRegistration(id: string): Promise<StudentRegistration | undefined> {
    const [registration] = await db.select().from(studentRegistrations).where(eq(studentRegistrations.id, id));
    return registration || undefined;
  }

  async createStudentRegistration(insertRegistration: InsertStudentRegistration): Promise<StudentRegistration> {
    const [registration] = await db.insert(studentRegistrations).values(insertRegistration).returning();
    return registration;
  }

  async updateStudentRegistrationStatus(id: string, status: string): Promise<StudentRegistration | undefined> {
    const [registration] = await db.update(studentRegistrations).set({ status } as any).where(eq(studentRegistrations.id, id)).returning();
    return registration || undefined;
  }

  // Newsletter
  async createNewsletterSubscription(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const [newsletter] = await db.insert(newsletters).values(insertNewsletter).returning();
    return newsletter;
  }

  async getNewsletterSubscriptions(): Promise<Newsletter[]> {
    return await db.select().from(newsletters).orderBy(desc(newsletters.subscribedAt));
  }
}

export const storage = new DatabaseStorage();
