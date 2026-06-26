# SUMIT OS - Premium Futuristic Portfolio Platform

SUMIT OS is a luxury monochrome, AI-operating-system-themed portfolio platform designed for a world-class Full Stack Developer & AI Explorer. It integrates advanced UI mechanics, simulated cryptographic vaults, and real-time backend synchronization.

---

## 💎 Design System & Aesthetic Direction
- **Luxury Monochrome**: Background `#000000`, surfaces `#0B0B0B`, text `#FFFFFF`, subtext `#A1A1AA`, borders `rgba(255,255,255,0.08)`.
- **AI Accent**: `#00E5FF` (cyan) used strictly for Indicators, Command Palette, Active Status, Terminal Cursor, and Analytics highlights.
- **Glassmorphism**: Elegant blur cards, high-definition thin borders, rounded corners (24px), micro-animations, and mouse follow spot lighting.

---

## ⚡ Tech Stack & Architecture

- **Frontend (`/`)**: React, Vite, TypeScript, Tailwind, Framer Motion, GSAP, Zustand, TanStack Query.
- **Backend (`/server`)**: Node.js, Express, MongoDB Atlas (Mongoose), JWT, Cloudinary, Multer.
- **Automation**: n8n Webhook Integrations.
- **Local Fallback DB**: If MongoDB Atlas URI is not supplied in environment, the server automatically reads and writes data inside `server/data_store.json`. Works immediately out-of-the-box!

---

## 🔐 Credentials & Default System Logins

- **Admin CMS Panel Link**: Navigate to `/` and scroll to the bottom CMS card or click `/goto admin` inside command drawer.
- **Default Login Password**: `sumitos123` (editable in `server/.env`).

---

## 🛠️ Getting Started & Dev Commands

Ensure you have Node.js version 18+ installed on your system.

### 1. Installation

Install dependencies for the root client and the backend server:
```bash
# Install root client dependencies
npm install

# Install server backend dependencies
npm run server-install
```

### 2. Launch Development Servers

Start both the frontend client dev server (Vite) and the backend API concurrently:
```bash
npm run dev
```
- Frontend Client runs on: `http://localhost:5173`
- Backend Express API runs on: `http://localhost:5000`

### 3. Build for Production

Compile typescript and create standard build bundles:
```bash
npm run build
```

---

## 🤖 Automations (n8n Webhook Configuration)

To connect active n8n automation triggers, configure the following webhooks in `server/.env`:

1. **Contact Form → Email Notification** (`N8N_CONTACT_EMAIL_WEBHOOK`): Notifies the owner of new dashboard messages.
2. **Contact Form → Auto Reply** (`N8N_CONTACT_REPLY_WEBHOOK`): Dispatches custom receipt confirmation auto-replies.
3. **Resume Download Tracking** (`N8N_RESUME_DOWNLOAD_WEBHOOK`): Fires webhook logging metrics whenever a resume vault file is decrypted.
4. **Visitor Analytics** (`N8N_VISITOR_ANALYTICS_WEBHOOK`): Streams traffic page views count to active charts.
5. **Weekly Reports** (`N8N_WEEKLY_REPORTS_WEBHOOK`): Compiled status logs of messages, downloads, and system usage.
6. **Project Publish Automation** (`N8N_PROJECT_PUBLISH_WEBHOOK`): Pushes a notification event when a new project is created in CMS.
7. **AI Portfolio Assistant** (`N8N_AI_PORTFOLIO_ASSISTANT_WEBHOOK`): Handles search inputs from the command drawer using agent sub-processes.
8. **Lead Collection Workflow** (`N8N_LEAD_COLLECTION_WEBHOOK`): Syncs submission credentials into leads collection sheets.
9. **Discord Notifications** (`N8N_DISCORD_NOTIFICATIONS_WEBHOOK`): Posts notifications directly inside Discord channels.
10. **Notion CRM Sync** (`N8N_NOTION_CRM_SYNC_WEBHOOK`): Records contacts data directly into database structures.
"# portolio" 
