import { 
  type User, 
  type InsertUser,
  type SiteSettings,
  type InsertSiteSettings,
  type ContactSubmission,
  type InsertContactSubmission
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Site settings methods
  getSiteSettings(): Promise<SiteSettings | undefined>;
  updateSiteSettings(settings: InsertSiteSettings): Promise<SiteSettings>;

  // Contact submission methods
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getAllContactSubmissions(): Promise<ContactSubmission[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private siteSettings: SiteSettings | null;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.users = new Map();
    this.siteSettings = null;
    this.contactSubmissions = new Map();

    // Initialize with default admin user
    this.createUser({
      email: "info@digiten.nl",
      password: "digiten339584!",
    });

    // Initialize with default site settings
    this.updateSiteSettings({
      businessName: "BEDRIJFSNAAM",
      logoText: "BEDRIJFSNAAM",
      logoUrl: null,
      phoneNumber: "+31 6 12345678",
      email: "info@dakdekker.nl",
      whatsappNumber: "31612345678",
      address: "Amsterdam, Nederland",
      googleMapsReviewUrl: null,
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getSiteSettings(): Promise<SiteSettings | undefined> {
    return this.siteSettings || undefined;
  }

  async updateSiteSettings(settings: InsertSiteSettings): Promise<SiteSettings> {
    const id = this.siteSettings?.id || randomUUID();
    const updatedSettings: SiteSettings = {
      id,
      businessName: settings.businessName ?? "BEDRIJFSNAAM",
      logoText: settings.logoText ?? "BEDRIJFSNAAM",
      logoUrl: settings.logoUrl ?? null,
      phoneNumber: settings.phoneNumber ?? null,
      email: settings.email ?? null,
      whatsappNumber: settings.whatsappNumber ?? null,
      address: settings.address ?? null,
      googleMapsReviewUrl: settings.googleMapsReviewUrl ?? null,
      updatedAt: new Date(),
    };
    this.siteSettings = updatedSettings;
    return updatedSettings;
  }

  async createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const contactSubmission: ContactSubmission = {
      id,
      name: submission.name,
      email: submission.email,
      phone: submission.phone,
      serviceType: submission.serviceType ?? null,
      message: submission.message ?? null,
      projectDetails: submission.projectDetails ?? null,
      createdAt: new Date(),
    };
    this.contactSubmissions.set(id, contactSubmission);
    return contactSubmission;
  }

  async getAllContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }
}

export const storage = new MemStorage();
