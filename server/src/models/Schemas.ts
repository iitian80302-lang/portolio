import mongoose, { Schema, Document } from 'mongoose';

// Project Interfaces
export interface IProject {
  title: string;
  description: string;
  tags: string[];
  link: string;
  category: string; // e.g. frontend, backend, AI, fullstack
  status: 'LIVE' | 'FEATURED' | 'IN DEVELOPMENT' | 'ARCHIVED';
  order: number;
}

export interface IProjectDoc extends IProject, Document {}

export const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tags: { type: [String], default: [] },
  link: { type: String, default: '' },
  category: { type: String, required: true },
  status: { type: String, enum: ['LIVE', 'FEATURED', 'IN DEVELOPMENT', 'ARCHIVED'], default: 'LIVE' },
  order: { type: Number, default: 0 }
});

// Skill Interfaces
export interface ISkill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'AI' | 'Cloud' | 'DevOps';
  percentage: number; // 0 to 100
  level: string; // e.g. Expert, Advanced, Intermediate
}

export interface ISkillDoc extends ISkill, Document {}

export const SkillSchema: Schema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  percentage: { type: Number, required: true },
  level: { type: String, required: true }
});

// Certificate Interfaces
export interface ICertificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  image: string; // Cloudinary URL
}

export interface ICertificateDoc extends ICertificate, Document {}

export const CertificateSchema: Schema = new Schema({
  title: { type: String, required: true },
  issuer: { type: String, required: true },
  date: { type: String, required: true },
  credentialUrl: { type: String, default: '' },
  image: { type: String, default: '' }
});

// Contact/Inquiry Interfaces
export interface IContact {
  name: string;
  email: string;
  message: string;
  date: Date;
}

export interface IContactDoc extends IContact, Document {}

export const ContactSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

// Analytics Interfaces
export interface IAnalytics {
  key: string; // e.g. 'page_views', 'resume_downloads'
  count: number;
  details: {
    ip?: string;
    userAgent?: string;
    timestamp: Date;
  }[];
}

export interface IAnalyticsDoc extends IAnalytics, Document {}

export const AnalyticsSchema: Schema = new Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  details: [{
    ip: String,
    userAgent: String,
    timestamp: { type: Date, default: Date.now }
  }]
});

// Mongoose Model declarations
export const ProjectModel = mongoose.model<IProjectDoc>('Project', ProjectSchema);
export const SkillModel = mongoose.model<ISkillDoc>('Skill', SkillSchema);
export const CertificateModel = mongoose.model<ICertificateDoc>('Certificate', CertificateSchema);
export const ContactModel = mongoose.model<IContactDoc>('Contact', ContactSchema);
export const AnalyticsModel = mongoose.model<IAnalyticsDoc>('Analytics', AnalyticsSchema);
