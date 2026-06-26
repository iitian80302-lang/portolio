import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import {
  ProjectModel, SkillModel, CertificateModel, ContactModel, AnalyticsModel,
  IProject, ISkill, ICertificate, IContact, IAnalytics
} from './Schemas.js';

// Setup local JSON file path for offline fallback
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = path.join(__dirname, '..', '..', 'data_store.json');

// Interface for local database storage
interface ILocalDB {
  projects: (IProject & { id: string })[];
  skills: (ISkill & { id: string })[];
  certificates: (ICertificate & { id: string })[];
  contacts: (IContact & { id: string })[];
  analytics: { [key: string]: IAnalytics };
}

// Initial default data seed
const DEFAULT_DATA: ILocalDB = {
  projects: [
    {
      id: "p1",
      title: "SUMIT OS v1",
      description: "Autonomous AI-Driven luxury OS Portfolio experience built with React, GSAP, and Node.",
      tags: ["React", "TypeScript", "GSAP", "Express"],
      link: "https://sumitos.vercel.app",
      category: "Frontend",
      status: "FEATURED",
      order: 1
    },
    {
      id: "p2",
      title: "Neural Engine Core",
      description: "Microservice routing orchestration layer built for scale using Golang and gRPC.",
      tags: ["Go", "gRPC", "Docker", "Redis"],
      link: "",
      category: "Backend",
      status: "IN DEVELOPMENT",
      order: 2
    },
    {
      id: "p3",
      title: "Cognitive Vision Agent",
      description: "Visual analysis model with real-time detection and automated labeling using PyTorch.",
      tags: ["Python", "PyTorch", "OpenCV"],
      link: "",
      category: "AI",
      status: "LIVE",
      order: 3
    }
  ],
  skills: [
    { id: "s1", name: "React / Next.js", category: "Frontend", percentage: 95, level: "Expert" },
    { id: "s2", name: "TypeScript", category: "Frontend", percentage: 92, level: "Expert" },
    { id: "s3", name: "Tailwind CSS", category: "Frontend", percentage: 98, level: "Expert" },
    { id: "s4", name: "Node.js / Express", category: "Backend", percentage: 88, level: "Advanced" },
    { id: "s5", name: "MongoDB & SQL", category: "Database", percentage: 85, level: "Advanced" },
    { id: "s6", name: "AI Agentic Workflows", category: "AI", percentage: 90, level: "Expert" },
    { id: "s7", name: "n8n Automation", category: "AI", percentage: 95, level: "Expert" },
    { id: "s8", name: "Docker & AWS", category: "Cloud", percentage: 80, level: "Advanced" },
    { id: "s9", name: "CI/CD & DevOps", category: "DevOps", percentage: 82, level: "Advanced" }
  ],
  certificates: [
    { id: "c1", title: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", date: "2025-10-12", credentialUrl: "https://aws.amazon.com", image: "" },
    { id: "c2", title: "Generative AI Developer Certification", issuer: "Google Cloud", date: "2026-02-18", credentialUrl: "https://cloud.google.com", image: "" }
  ],
  contacts: [],
  analytics: {}
};

// Helper functions to read/write local store
function readLocalDB(): ILocalDB {
  try {
    if (!fs.existsSync(LOCAL_DB_PATH)) {
      fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(DEFAULT_DATA, null, 2), 'utf8');
      return DEFAULT_DATA;
    }
    const data = fs.readFileSync(LOCAL_DB_PATH, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to read local DB, using defaults", error);
    return DEFAULT_DATA;
  }
}

function writeLocalDB(data: ILocalDB): void {
  try {
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error("Failed to write local DB", error);
  }
}

// Check if we should use MongoDB or local JSON
export function isMongoConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export const db = {
  // Projects
  async getProjects() {
    if (isMongoConnected()) {
      return await ProjectModel.find().sort({ order: 1 });
    } else {
      const data = readLocalDB();
      return data.projects;
    }
  },

  async createProject(projectData: IProject) {
    if (isMongoConnected()) {
      return await ProjectModel.create(projectData);
    } else {
      const data = readLocalDB();
      const newProj = { ...projectData, id: 'proj_' + Math.random().toString(36).substr(2, 9) };
      data.projects.push(newProj);
      writeLocalDB(data);
      return newProj;
    }
  },

  async updateProject(id: string, projectData: Partial<IProject>) {
    if (isMongoConnected()) {
      return await ProjectModel.findByIdAndUpdate(id, projectData, { new: true });
    } else {
      const data = readLocalDB();
      const idx = data.projects.findIndex(p => p.id === id);
      if (idx !== -1) {
        data.projects[idx] = { ...data.projects[idx], ...projectData };
        writeLocalDB(data);
        return data.projects[idx];
      }
      return null;
    }
  },

  async deleteProject(id: string) {
    if (isMongoConnected()) {
      return await ProjectModel.findByIdAndDelete(id);
    } else {
      const data = readLocalDB();
      const idx = data.projects.findIndex(p => p.id === id);
      if (idx !== -1) {
        const removed = data.projects[idx];
        data.projects.splice(idx, 1);
        writeLocalDB(data);
        return removed;
      }
      return null;
    }
  },

  // Skills
  async getSkills() {
    if (isMongoConnected()) {
      return await SkillModel.find();
    } else {
      const data = readLocalDB();
      return data.skills;
    }
  },

  async createSkill(skillData: ISkill) {
    if (isMongoConnected()) {
      return await SkillModel.create(skillData);
    } else {
      const data = readLocalDB();
      const newSkill = { ...skillData, id: 'skill_' + Math.random().toString(36).substr(2, 9) };
      data.skills.push(newSkill);
      writeLocalDB(data);
      return newSkill;
    }
  },

  async updateSkill(id: string, skillData: Partial<ISkill>) {
    if (isMongoConnected()) {
      return await SkillModel.findByIdAndUpdate(id, skillData, { new: true });
    } else {
      const data = readLocalDB();
      const idx = data.skills.findIndex(s => s.id === id);
      if (idx !== -1) {
        data.skills[idx] = { ...data.skills[idx], ...skillData };
        writeLocalDB(data);
        return data.skills[idx];
      }
      return null;
    }
  },

  async deleteSkill(id: string) {
    if (isMongoConnected()) {
      return await SkillModel.findByIdAndDelete(id);
    } else {
      const data = readLocalDB();
      const idx = data.skills.findIndex(s => s.id === id);
      if (idx !== -1) {
        const removed = data.skills[idx];
        data.skills.splice(idx, 1);
        writeLocalDB(data);
        return removed;
      }
      return null;
    }
  },

  // Certificates
  async getCertificates() {
    if (isMongoConnected()) {
      return await CertificateModel.find();
    } else {
      const data = readLocalDB();
      return data.certificates;
    }
  },

  async createCertificate(certData: ICertificate) {
    if (isMongoConnected()) {
      return await CertificateModel.create(certData);
    } else {
      const data = readLocalDB();
      const newCert = { ...certData, id: 'cert_' + Math.random().toString(36).substr(2, 9) };
      data.certificates.push(newCert);
      writeLocalDB(data);
      return newCert;
    }
  },

  async updateCertificate(id: string, certData: Partial<ICertificate>) {
    if (isMongoConnected()) {
      return await CertificateModel.findByIdAndUpdate(id, certData, { new: true });
    } else {
      const data = readLocalDB();
      const idx = data.certificates.findIndex(c => c.id === id);
      if (idx !== -1) {
        data.certificates[idx] = { ...data.certificates[idx], ...certData };
        writeLocalDB(data);
        return data.certificates[idx];
      }
      return null;
    }
  },

  async deleteCertificate(id: string) {
    if (isMongoConnected()) {
      return await CertificateModel.findByIdAndDelete(id);
    } else {
      const data = readLocalDB();
      const idx = data.certificates.findIndex(c => c.id === id);
      if (idx !== -1) {
        const removed = data.certificates[idx];
        data.certificates.splice(idx, 1);
        writeLocalDB(data);
        return removed;
      }
      return null;
    }
  },

  // Contacts
  async getContacts() {
    if (isMongoConnected()) {
      return await ContactModel.find().sort({ date: -1 });
    } else {
      const data = readLocalDB();
      return [...data.contacts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
  },

  async createContact(contactData: Omit<IContact, 'date'>) {
    const contactObj = { ...contactData, date: new Date() };
    if (isMongoConnected()) {
      return await ContactModel.create(contactObj);
    } else {
      const data = readLocalDB();
      const newContact = { ...contactObj, id: 'contact_' + Math.random().toString(36).substr(2, 9) };
      data.contacts.push(newContact);
      writeLocalDB(data);
      return newContact;
    }
  },

  async deleteContact(id: string) {
    if (isMongoConnected()) {
      return await ContactModel.findByIdAndDelete(id);
    } else {
      const data = readLocalDB();
      const idx = data.contacts.findIndex(c => c.id === id);
      if (idx !== -1) {
        const removed = data.contacts[idx];
        data.contacts.splice(idx, 1);
        writeLocalDB(data);
        return removed;
      }
      return null;
    }
  },

  // Analytics
  async getAnalytics() {
    if (isMongoConnected()) {
      const items = await AnalyticsModel.find();
      const result: { [key: string]: any } = {};
      items.forEach(item => {
        result[item.key] = { count: item.count, details: item.details };
      });
      return result;
    } else {
      const data = readLocalDB();
      return data.analytics;
    }
  },

  async logAnalyticsEvent(key: string, detail?: { ip?: string; userAgent?: string }) {
    const detailObj = {
      ip: detail?.ip || '127.0.0.1',
      userAgent: detail?.userAgent || 'Unknown Browser',
      timestamp: new Date()
    };

    if (isMongoConnected()) {
      return await AnalyticsModel.findOneAndUpdate(
        { key },
        {
          $inc: { count: 1 },
          $push: { details: detailObj }
        },
        { upsert: true, new: true }
      );
    } else {
      const data = readLocalDB();
      if (!data.analytics[key]) {
        data.analytics[key] = { key, count: 0, details: [] };
      }
      data.analytics[key].count += 1;
      data.analytics[key].details.push(detailObj);
      writeLocalDB(data);
      return data.analytics[key];
    }
  }
};
