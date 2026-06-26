import { Router, Response } from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../models/db.js';
import { authMiddleware, IAuthRequest } from '../middleware/auth.js';

export const apiRouter = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'sumit-os-secret-key-9988';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'sumitos123';

// Helper to safely trigger n8n webhooks asynchronously
async function triggerN8N(webhookUrl: string | undefined, payload: any) {
  if (!webhookUrl) return;
  try {
    // Fire and forget, don't wait for response to speed up API
    fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(err => {
      console.error(`n8n webhook error for URL ${webhookUrl}:`, err.message);
    });
  } catch (error: any) {
    console.error("n8n call failed:", error.message);
  }
}

// ----------------------------------------------------
// AUTHENTICATION
// ----------------------------------------------------
apiRouter.post('/auth/login', async (req, res) => {
  const { password } = req.body;
  if (!password) {
    res.status(400).json({ message: 'Password is required' });
    return;
  }

  if (password === ADMIN_PASSWORD) {
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } else {
    res.status(401).json({ message: 'Invalid password' });
  }
});

apiRouter.get('/auth/verify', authMiddleware, (req, res) => {
  res.json({ valid: true });
});

// ----------------------------------------------------
// PROJECTS
// ----------------------------------------------------
apiRouter.get('/projects', async (req, res) => {
  try {
    const projects = await db.getProjects();
    res.json(projects);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

apiRouter.post('/projects', authMiddleware, async (req, res) => {
  try {
    const project = await db.createProject(req.body);
    // n8n Trigger 6: Project Publish Automation
    triggerN8N(process.env.N8N_PROJECT_PUBLISH_WEBHOOK, { event: 'project_published', project });
    res.status(201).json(project);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

apiRouter.put('/projects/:id', authMiddleware, async (req, res) => {
  try {
    const project = await db.updateProject(req.params.id, req.body);
    if (!project) {
      res.status(404).json({ message: 'Project not found' });
      return;
    }
    res.json(project);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

apiRouter.delete('/projects/:id', authMiddleware, async (req, res) => {
  try {
    const project = await db.deleteProject(req.params.id);
    if (!project) {
      res.status(404).json({ message: 'Project not found' });
      return;
    }
    res.json({ message: 'Project deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// ----------------------------------------------------
// SKILLS
// ----------------------------------------------------
apiRouter.get('/skills', async (req, res) => {
  try {
    const skills = await db.getSkills();
    res.json(skills);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

apiRouter.post('/skills', authMiddleware, async (req, res) => {
  try {
    const skill = await db.createSkill(req.body);
    res.status(201).json(skill);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

apiRouter.put('/skills/:id', authMiddleware, async (req, res) => {
  try {
    const skill = await db.updateSkill(req.params.id, req.body);
    if (!skill) {
      res.status(404).json({ message: 'Skill not found' });
      return;
    }
    res.json(skill);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

apiRouter.delete('/skills/:id', authMiddleware, async (req, res) => {
  try {
    const skill = await db.deleteSkill(req.params.id);
    if (!skill) {
      res.status(404).json({ message: 'Skill not found' });
      return;
    }
    res.json({ message: 'Skill deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// ----------------------------------------------------
// CERTIFICATES
// ----------------------------------------------------
apiRouter.get('/certificates', async (req, res) => {
  try {
    const certificates = await db.getCertificates();
    res.json(certificates);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

apiRouter.post('/certificates', authMiddleware, async (req, res) => {
  try {
    const certificate = await db.createCertificate(req.body);
    res.status(201).json(certificate);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

apiRouter.put('/certificates/:id', authMiddleware, async (req, res) => {
  try {
    const certificate = await db.updateCertificate(req.params.id, req.body);
    if (!certificate) {
      res.status(404).json({ message: 'Certificate not found' });
      return;
    }
    res.json(certificate);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

apiRouter.delete('/certificates/:id', authMiddleware, async (req, res) => {
  try {
    const certificate = await db.deleteCertificate(req.params.id);
    if (!certificate) {
      res.status(404).json({ message: 'Certificate not found' });
      return;
    }
    res.json({ message: 'Certificate deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// ----------------------------------------------------
// CONTACT / TERMINAL FORM
// ----------------------------------------------------
apiRouter.get('/contacts', authMiddleware, async (req, res) => {
  try {
    const contacts = await db.getContacts();
    res.json(contacts);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

apiRouter.post('/contacts', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    res.status(400).json({ message: 'All fields (name, email, message) are required' });
    return;
  }

  try {
    const contact = await db.createContact({ name, email, message });

    // Trigger n8n integrations:
    // 1. Email Notification (N8N_CONTACT_EMAIL_WEBHOOK)
    // 2. Auto Reply (N8N_CONTACT_REPLY_WEBHOOK)
    // 8. Lead Collection Workflow (N8N_LEAD_COLLECTION_WEBHOOK)
    // 9. Discord Notifications (N8N_DISCORD_NOTIFICATIONS_WEBHOOK)
    // 10. Notion CRM Sync (N8N_NOTION_CRM_SYNC_WEBHOOK)
    const payload = {
      event: 'contact_form_submitted',
      contactId: contact.id || (contact as any)._id,
      name,
      email,
      message,
      submittedAt: new Date().toISOString()
    };
    
    triggerN8N(process.env.N8N_CONTACT_EMAIL_WEBHOOK, payload);
    triggerN8N(process.env.N8N_CONTACT_REPLY_WEBHOOK, payload);
    triggerN8N(process.env.N8N_LEAD_COLLECTION_WEBHOOK, payload);
    triggerN8N(process.env.N8N_DISCORD_NOTIFICATIONS_WEBHOOK, payload);
    triggerN8N(process.env.N8N_NOTION_CRM_SYNC_WEBHOOK, payload);

    res.status(201).json({ message: 'Message sent successfully', data: contact });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

apiRouter.delete('/contacts/:id', authMiddleware, async (req, res) => {
  try {
    const contact = await db.deleteContact(req.params.id);
    if (!contact) {
      res.status(404).json({ message: 'Contact message not found' });
      return;
    }
    res.json({ message: 'Message deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// ----------------------------------------------------
// ANALYTICS & WEBHOOK LOGGING
// ----------------------------------------------------
apiRouter.get('/analytics', authMiddleware, async (req, res) => {
  try {
    const stats = await db.getAnalytics();
    res.json(stats);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

apiRouter.post('/analytics', async (req, res) => {
  const { key } = req.body;
  if (!key) {
    res.status(400).json({ message: 'Analytics event key is required' });
    return;
  }

  const clientIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];

  try {
    const record = await db.logAnalyticsEvent(key, { ip: clientIp, userAgent });

    // Trigger n8n integrations:
    // 3. Resume Download Tracking (if key === 'resume_downloads')
    // 4. Visitor Analytics (if key === 'page_views')
    const payload = {
      event: key,
      ip: clientIp,
      userAgent,
      count: record.count,
      timestamp: new Date().toISOString()
    };

    if (key === 'resume_downloads') {
      triggerN8N(process.env.N8N_RESUME_DOWNLOAD_WEBHOOK, payload);
      triggerN8N(process.env.N8N_DISCORD_NOTIFICATIONS_WEBHOOK, { ...payload, message: "Resume downloaded by a visitor!" });
    } else if (key === 'page_views') {
      triggerN8N(process.env.N8N_VISITOR_ANALYTICS_WEBHOOK, payload);
    }

    res.json({ success: true, count: record.count });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

// AI Portfolio Assistant endpoint (n8n Webhook Interface)
apiRouter.post('/ai-assistant', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) {
    res.status(400).json({ message: 'Prompt is required' });
    return;
  }

  // Check if we have the n8n AI Assistant Webhook set
  const assistantUrl = process.env.N8N_AI_PORTFOLIO_ASSISTANT_WEBHOOK;
  if (assistantUrl) {
    try {
      const response = await fetch(assistantUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, timestamp: new Date().toISOString() })
      });
      const data = await response.json();
      res.json({ answer: data.answer || "I'm analyzing your request via my AI sub-processor..." });
    } catch (err: any) {
      console.error("AI Assistant Webhook Error:", err.message);
      res.json({ answer: "My neural link is currently offline. Let me provide a local response: Sumit is a Full Stack Developer specializing in React, Node, and AI engineering." });
    }
  } else {
    // Local offline mock response database
    const lowercasePrompt = prompt.toLowerCase();
    let answer = "System query processed. Sumit is a Full Stack Developer based in India, building intelligence layers with TypeScript and AI integrations.";
    
    if (lowercasePrompt.includes('project') || lowercasePrompt.includes('work')) {
      answer = "Sumit has built over 12 projects. Key projects include SUMIT OS v1, Neural Engine Core, and Cognitive Vision Agent. Explore the Bento Grid below for full details.";
    } else if (lowercasePrompt.includes('skills') || lowercasePrompt.includes('tech') || lowercasePrompt.includes('stack')) {
      answer = "My tech diagnostics report expertise in Frontend (React, TS, Tailwind), Backend (Node, Express, gRPC), Databases (MongoDB, SQL), AI Engineering, Cloud (AWS, Docker), and Automation (n8n).";
    } else if (lowercasePrompt.includes('contact') || lowercasePrompt.includes('email') || lowercasePrompt.includes('hire')) {
      answer = "You can establish a neural link directly by typing details in the Communication Terminal at the bottom of the dashboard, or email him at sumit@example.com.";
    } else if (lowercasePrompt.includes('resume') || lowercasePrompt.includes('cv')) {
      answer = "You can download my verified credential resume from the AI Resume Vault section, located right above the certification vault.";
    }
    
    res.json({ answer });
  }
});
