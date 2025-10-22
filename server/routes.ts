import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import { 
  insertCentreSchema, insertProgrammeSchema, insertVacancySchema, insertTenderSchema,
  insertJobApplicationSchema, insertVendorRegistrationSchema, insertStudentRegistrationSchema,
  insertNewsletterSchema
} from "@shared/schema";
import session from "express-session";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePassword(password: string, hash: string): Promise<boolean> {
  const [hashedPassword, salt] = hash.split(".");
  const hashedPasswordBuf = Buffer.from(hashedPassword, "hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return timingSafeEqual(hashedPasswordBuf, buf);
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Session setup
  app.use(session({
    secret: process.env.SESSION_SECRET || "mpumalanga-cet-secret-key",
    resave: false,
    saveUninitialized: false,
    cookie: { 
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
  }));

  app.use(passport.initialize());
  app.use(passport.session());

  // Passport configuration
  passport.use(new LocalStrategy(async (username, password, done) => {
    try {
      const user = await storage.getUserByUsername(username);
      if (!user) {
        return done(null, false, { message: "Incorrect username" });
      }
      const isValid = await comparePassword(password, user.password);
      if (!isValid) {
        return done(null, false, { message: "Incorrect password" });
      }
      return done(null, user);
    } catch (error) {
      return done(error);
    }
  }));

  passport.serializeUser((user: any, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Middleware to check authentication
  const isAuthenticated = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) {
      return next();
    }
    res.status(401).json({ message: "Unauthorized" });
  };

  const isAdmin = (req: any, res: any, next: any) => {
    if (req.isAuthenticated() && req.user.role === "admin") {
      return next();
    }
    res.status(403).json({ message: "Forbidden - Admin access required" });
  };

  // ========== Authentication Routes ==========
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password, fullName, email, role } = req.body;
      
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        fullName,
        email,
        role: role || "student"
      });

      res.json({ id: user.id, username: user.username, role: user.role });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/auth/login", passport.authenticate("local"), (req, res) => {
    const user = req.user as any;
    res.json({ id: user.id, username: user.username, role: user.role, fullName: user.fullName });
  });

  app.post("/api/auth/logout", (req, res) => {
    req.logout(() => {
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", isAuthenticated, (req, res) => {
    const user = req.user as any;
    res.json({ id: user.id, username: user.username, role: user.role, fullName: user.fullName, email: user.email });
  });

  // ========== Centres Routes ==========
  app.get("/api/centres", async (req, res) => {
    try {
      const centres = await storage.getCentres();
      res.json(centres);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/centres/:id", async (req, res) => {
    try {
      const centre = await storage.getCentre(req.params.id);
      if (!centre) {
        return res.status(404).json({ message: "Centre not found" });
      }
      res.json(centre);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/centres", isAdmin, async (req, res) => {
    try {
      const data = insertCentreSchema.parse(req.body);
      const centre = await storage.createCentre(data);
      res.status(201).json(centre);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/centres/:id", isAdmin, async (req, res) => {
    try {
      const centre = await storage.updateCentre(req.params.id, req.body);
      if (!centre) {
        return res.status(404).json({ message: "Centre not found" });
      }
      res.json(centre);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/centres/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteCentre(req.params.id);
      res.json({ message: "Centre deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ========== Programmes Routes ==========
  app.get("/api/programmes", async (req, res) => {
    try {
      const programmes = await storage.getProgrammes();
      res.json(programmes);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/programmes/:id", async (req, res) => {
    try {
      const programme = await storage.getProgramme(req.params.id);
      if (!programme) {
        return res.status(404).json({ message: "Programme not found" });
      }
      res.json(programme);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/programmes", isAdmin, async (req, res) => {
    try {
      const data = insertProgrammeSchema.parse(req.body);
      const programme = await storage.createProgramme(data);
      res.status(201).json(programme);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/programmes/:id", isAdmin, async (req, res) => {
    try {
      const programme = await storage.updateProgramme(req.params.id, req.body);
      if (!programme) {
        return res.status(404).json({ message: "Programme not found" });
      }
      res.json(programme);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/programmes/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteProgramme(req.params.id);
      res.json({ message: "Programme deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ========== Vacancies Routes ==========
  app.get("/api/vacancies", async (req, res) => {
    try {
      const vacancies = await storage.getVacancies();
      res.json(vacancies);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/vacancies/:id", async (req, res) => {
    try {
      const vacancy = await storage.getVacancy(req.params.id);
      if (!vacancy) {
        return res.status(404).json({ message: "Vacancy not found" });
      }
      res.json(vacancy);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/vacancies", isAdmin, async (req, res) => {
    try {
      const data = insertVacancySchema.parse(req.body);
      const vacancy = await storage.createVacancy(data);
      res.status(201).json(vacancy);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/vacancies/:id", isAdmin, async (req, res) => {
    try {
      const vacancy = await storage.updateVacancy(req.params.id, req.body);
      if (!vacancy) {
        return res.status(404).json({ message: "Vacancy not found" });
      }
      res.json(vacancy);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/vacancies/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteVacancy(req.params.id);
      res.json({ message: "Vacancy deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ========== Tenders Routes ==========
  app.get("/api/tenders", async (req, res) => {
    try {
      const tenders = await storage.getTenders();
      res.json(tenders);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/tenders/:id", async (req, res) => {
    try {
      const tender = await storage.getTender(req.params.id);
      if (!tender) {
        return res.status(404).json({ message: "Tender not found" });
      }
      res.json(tender);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/tenders", isAdmin, async (req, res) => {
    try {
      const data = insertTenderSchema.parse(req.body);
      const tender = await storage.createTender(data);
      res.status(201).json(tender);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/tenders/:id", isAdmin, async (req, res) => {
    try {
      const tender = await storage.updateTender(req.params.id, req.body);
      if (!tender) {
        return res.status(404).json({ message: "Tender not found" });
      }
      res.json(tender);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.delete("/api/tenders/:id", isAdmin, async (req, res) => {
    try {
      await storage.deleteTender(req.params.id);
      res.json({ message: "Tender deleted successfully" });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ========== Job Applications Routes ==========
  app.get("/api/job-applications", isAdmin, async (req, res) => {
    try {
      const vacancyId = req.query.vacancyId as string | undefined;
      const applications = await storage.getJobApplications(vacancyId);
      res.json(applications);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/job-applications", async (req, res) => {
    try {
      const data = insertJobApplicationSchema.parse(req.body);
      const application = await storage.createJobApplication(data);
      res.status(201).json(application);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // ========== Vendor Registrations Routes ==========
  app.get("/api/vendor-registrations", isAdmin, async (req, res) => {
    try {
      const registrations = await storage.getVendorRegistrations();
      res.json(registrations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/vendor-registrations", async (req, res) => {
    try {
      const data = insertVendorRegistrationSchema.parse(req.body);
      const registration = await storage.createVendorRegistration(data);
      res.status(201).json(registration);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // ========== Student Registrations Routes ==========
  app.get("/api/student-registrations", isAdmin, async (req, res) => {
    try {
      const registrations = await storage.getStudentRegistrations();
      res.json(registrations);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/student-registrations/:id", isAuthenticated, async (req, res) => {
    try {
      const registration = await storage.getStudentRegistration(req.params.id);
      if (!registration) {
        return res.status(404).json({ message: "Registration not found" });
      }
      res.json(registration);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/student-registrations", async (req, res) => {
    try {
      const data = insertStudentRegistrationSchema.parse(req.body);
      const registration = await storage.createStudentRegistration(data);
      res.status(201).json(registration);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/student-registrations/:id/status", isAdmin, async (req, res) => {
    try {
      const { status } = req.body;
      const registration = await storage.updateStudentRegistrationStatus(req.params.id, status);
      if (!registration) {
        return res.status(404).json({ message: "Registration not found" });
      }
      res.json(registration);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // ========== Newsletter Routes ==========
  app.post("/api/newsletter", async (req, res) => {
    try {
      const data = insertNewsletterSchema.parse(req.body);
      const subscription = await storage.createNewsletterSubscription(data);
      res.status(201).json(subscription);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.get("/api/newsletter", isAdmin, async (req, res) => {
    try {
      const subscriptions = await storage.getNewsletterSubscriptions();
      res.json(subscriptions);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
