import { db } from "./db";
import { users, centres, programmes, vacancies, tenders } from "@shared/schema";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function seed() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await hashPassword("admin123");
  const [admin] = await db.insert(users).values({
    username: "admin",
    password: adminPassword,
    role: "admin",
    fullName: "System Administrator",
    email: "admin@mpumalangacetc.co.za"
  }).returning();
  console.log("Created admin user:", admin.username);

  // Add centres
  const centreData = [
    {
      name: "Siyabuswa Community Learning Centre",
      type: "Main Centre",
      physicalAddress: "123 Main Street, Siyabuswa, Mpumalanga",
      telephone: "013 120 4063",
      postLiteracyPrograms: ["ABET Level 1-4", "Adult Literacy"],
      academicQualifications: ["NC(V) Level 2-4", "National Certificate"],
      skillsPrograms: ["Computer Literacy", "Business Skills", "Agriculture"],
    },
    {
      name: "Mbombela Learning Centre",
      type: "Main Centre",
      physicalAddress: "45 Mandela Drive, Mbombela, Mpumalanga",
      telephone: "013 755 2001",
      postLiteracyPrograms: ["ABET Level 1-4"],
      academicQualifications: ["NC(V) Level 2-4"],
      skillsPrograms: ["Hospitality", "Tourism", "Computer Skills"],
    },
    {
      name: "Ermelo Satellite Centre",
      type: "Satellite Centre",
      physicalAddress: "78 Church Street, Ermelo, Mpumalanga",
      telephone: "017 811 3456",
      postLiteracyPrograms: ["Adult Literacy"],
      academicQualifications: ["National Certificate"],
      skillsPrograms: ["Business Skills", "Computer Literacy"],
    }
  ];

  const createdCentres = await db.insert(centres).values(centreData).returning();
  console.log(`Created ${createdCentres.length} centres`);

  // Add programmes
  const programmeData = [
    {
      title: "Business Management",
      category: "Vocational Training",
      description: "Learn essential business management skills including financial planning, marketing, and operations management for small and medium enterprises.",
      admissionRequirements: "Grade 9 or equivalent, Basic literacy and numeracy skills",
      duration: "12 months",
      imageUrl: null,
    },
    {
      title: "Adult Basic Education",
      category: "Literacy",
      description: "Foundation literacy and numeracy skills for adults seeking to improve their educational qualifications. ABET Levels 1-4 available.",
      admissionRequirements: "No formal requirements, Open to all adult learners",
      duration: "6 months",
      imageUrl: null,
    },
    {
      title: "Information Technology",
      category: "Skills Programme",
      description: "Computer literacy and IT skills for the modern workplace, from basics to advanced applications including Microsoft Office and internet usage.",
      admissionRequirements: "Basic literacy, Interest in technology",
      duration: "9 months",
      imageUrl: null,
    }
  ];

  const createdProgrammes = await db.insert(programmes).values(programmeData).returning();
  console.log(`Created ${createdProgrammes.length} programmes`);

  // Add vacancies
  const vacancyData = [
    {
      title: "Lecturer: Business Studies",
      department: "Academic",
      closingDate: new Date("2025-11-30"),
      requirements: "Bachelor's degree in Business Administration or related field, 3+ years teaching experience, excellent communication skills, passion for adult education",
      responsibilities: "Teach business studies courses, Develop curriculum materials, Assess student progress, Mentor adult learners"
    },
    {
      title: "IT Support Technician",
      department: "IT Services",
      closingDate: new Date("2025-12-15"),
      requirements: "Diploma in Information Technology, experience with network administration, hardware troubleshooting, and user support",
      responsibilities: "Maintain computer labs, Provide technical support to staff and students, Install and configure software, Network administration"
    }
  ];

  const createdVacancies = await db.insert(vacancies).values(vacancyData).returning();
  console.log(`Created ${createdVacancies.length} vacancies`);

  // Add tenders
  const tenderData = [
    {
      tenderNumber: "MCET/2025/001",
      title: "Supply and Delivery of Office Furniture",
      description: "The Mpumalanga CET College invites suitably qualified service providers to submit proposals for the supply and delivery of office furniture for various learning centres across the province.",
      closingDate: new Date("2025-12-15"),
      documentUrl: null
    }
  ];

  const createdTenders = await db.insert(tenders).values(tenderData).returning();
  console.log(`Created ${createdTenders.length} tenders`);

  console.log("\nDatabase seeded successfully!");
  console.log("\nAdmin credentials:");
  console.log("Username: admin");
  console.log("Password: admin123");
  
  process.exit(0);
}

seed().catch((error) => {
  console.error("Error seeding database:", error);
  process.exit(1);
});
