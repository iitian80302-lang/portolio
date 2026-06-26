import React, { useState, useEffect } from 'react';
import { LayoutDashboard, FolderKanban, Cpu, Award, Mail, Sliders, Lock, Unlock, Trash, Plus } from 'lucide-react';

export const AdminCMS: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [activeTab, setActiveTab] = useState<'analytics' | 'projects' | 'skills' | 'certs' | 'inbox' | 'system'>('analytics');
  
  // Dashboard states
  const [projects, setProjects] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [certs, setCerts] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [analytics, setAnalytics] = useState<any>({});
  
  // Create / Edit forms
  const [newProject, setNewProject] = useState({ title: '', description: '', tags: '', link: '', category: 'Frontend', status: 'LIVE', order: 0 });
  const [newSkill, setNewSkill] = useState({ name: '', category: 'Frontend', percentage: 90, level: 'Expert' });
  const [newCert, setNewCert] = useState({ title: '', issuer: '', date: '', credentialUrl: '', image: '' });
  const [glowIntensity, setGlowIntensity] = useState('medium');

  // Load backend data if authenticated
  useEffect(() => {
    const token = localStorage.getItem('sumit_os_token');
    if (token) {
      setIsAuthenticated(true);
      fetchCMSData(token);
    }
  }, [isAuthenticated]);

  const fetchCMSData = async (token: string) => {
    const headers = { 'Authorization': `Bearer ${token}` };
    try {
      const pRes = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/projects`);
      const sRes = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/skills`);
      const cRes = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/certificates`);
      const inRes = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/contacts`, { headers });
      const anRes = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/analytics`, { headers });

      if (pRes.ok) setProjects(await pRes.json());
      if (sRes.ok) setSkills(await sRes.json());
      if (cRes.ok) setCerts(await cRes.json());
      if (inRes.ok) setContacts(await inRes.json());
      if (anRes.ok) setAnalytics(await anRes.json());
    } catch (err) {}
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('sumit_os_token', data.token);
        setIsAuthenticated(true);
      } else {
        setErrorMsg(data.message || 'Authentication failed');
      }
    } catch (err) {
      setErrorMsg('Server connection timeout');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sumit_os_token');
    setIsAuthenticated(false);
  };

  // CRUD handlers
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('sumit_os_token');
    const formatted = {
      ...newProject,
      tags: newProject.tags.split(',').map(t => t.trim()).filter(Boolean),
      order: Number(newProject.order)
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(formatted)
      });
      if (res.ok) {
        setNewProject({ title: '', description: '', tags: '', link: '', category: 'Frontend', status: 'LIVE', order: 0 });
        fetchCMSData(token!);
      }
    } catch (err) {}
  };

  const handleDeleteProject = async (id: string) => {
    const token = localStorage.getItem('sumit_os_token');
    try {
      await fetch(`${import.meta.env.VITE_API_URL || ''}/api/projects/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchCMSData(token!);
    } catch (err) {}
  };

  const handleAddSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('sumit_os_token');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/skills`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(newSkill)
      });
      if (res.ok) {
        setNewSkill({ name: '', category: 'Frontend', percentage: 90, level: 'Expert' });
        fetchCMSData(token!);
      }
    } catch (err) {}
  };

  const handleDeleteSkill = async (id: string) => {
    const token = localStorage.getItem('sumit_os_token');
    try {
      await fetch(`${import.meta.env.VITE_API_URL || ''}/api/skills/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchCMSData(token!);
    } catch (err) {}
  };

  const handleAddCert = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('sumit_os_token');
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/certificates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(newCert)
      });
      if (res.ok) {
        setNewCert({ title: '', issuer: '', date: '', credentialUrl: '', image: '' });
        fetchCMSData(token!);
      }
    } catch (err) {}
  };

  const handleDeleteCert = async (id: string) => {
    const token = localStorage.getItem('sumit_os_token');
    try {
      await fetch(`${import.meta.env.VITE_API_URL || ''}/api/certificates/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchCMSData(token!);
    } catch (err) {}
  };

  const handleDeleteContact = async (id: string) => {
    const token = localStorage.getItem('sumit_os_token');
    try {
      await fetch(`${import.meta.env.VITE_API_URL || ''}/api/contacts/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchCMSData(token!);
    } catch (err) {}
  };

  // Auth gate layout rendering
  if (!isAuthenticated) {
    return (
      <section id="admin" className="py-24 px-6 border-b border-white/5 bg-black relative flex items-center justify-center min-h-[70vh]">
        <div className="w-full max-w-md bg-[#0B0B0B] border border-white/10 p-8 rounded-[24px] relative overflow-hidden shadow-2xl">
          <div className="scanline" />
          <div className="flex flex-col items-center mb-6">
            <div className="p-3 bg-rose-500/5 border border-rose-500/20 rounded-xl mb-4">
              <Lock className="w-8 h-8 text-rose-500 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold font-mono tracking-wide text-white">AUTHENTICATE SYSTEM</h3>
            <span className="text-[10px] text-zinc-500 font-mono tracking-widest mt-1">CMS ADMIN GATE</span>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-secondary tracking-widest">ACCESS PASSWORD:</label>
              <input
                type="password"
                placeholder="Enter admin password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-white/10 rounded-xl text-white outline-none focus:border-cyan-accent/50 transition"
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-950/20 border border-rose-500/20 text-rose-500 rounded-xl text-center">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition tracking-widest cursor-pointer"
            >
              DECRYPT ENTRY
            </button>
          </form>
        </div>
      </section>
    );
  }

  return (
    <section id="admin" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-7xl mx-auto bg-[#0B0B0B] border border-white/10 rounded-[24px] overflow-hidden shadow-2xl min-h-[600px] flex flex-col md:flex-row">
        
        {/* Sidebar Nav panels */}
        <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-white/10 p-6 flex flex-col justify-between font-mono text-xs text-secondary bg-black/25">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-white/10 text-white select-none">
              <Unlock className="w-4 h-4 text-cyan-accent" />
              <span className="font-bold tracking-widest uppercase">SUMIT OS CMS</span>
            </div>

            <nav className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible">
              <button
                onClick={() => setActiveTab('analytics')}
                className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center gap-2 border transition ${
                  activeTab === 'analytics' ? 'bg-cyan-accent/5 border-cyan-accent text-cyan-accent' : 'bg-transparent border-transparent hover:text-white'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Analytics</span>
              </button>
              <button
                onClick={() => setActiveTab('projects')}
                className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center gap-2 border transition ${
                  activeTab === 'projects' ? 'bg-cyan-accent/5 border-cyan-accent text-cyan-accent' : 'bg-transparent border-transparent hover:text-white'
                }`}
              >
                <FolderKanban className="w-4 h-4" />
                <span>Projects</span>
              </button>
              <button
                onClick={() => setActiveTab('skills')}
                className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center gap-2 border transition ${
                  activeTab === 'skills' ? 'bg-cyan-accent/5 border-cyan-accent text-cyan-accent' : 'bg-transparent border-transparent hover:text-white'
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>Skills</span>
              </button>
              <button
                onClick={() => setActiveTab('certs')}
                className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center gap-2 border transition ${
                  activeTab === 'certs' ? 'bg-cyan-accent/5 border-cyan-accent text-cyan-accent' : 'bg-transparent border-transparent hover:text-white'
                }`}
              >
                <Award className="w-4 h-4" />
                <span>Certs</span>
              </button>
              <button
                onClick={() => setActiveTab('inbox')}
                className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center gap-2 border transition relative ${
                  activeTab === 'inbox' ? 'bg-cyan-accent/5 border-cyan-accent text-cyan-accent' : 'bg-transparent border-transparent hover:text-white'
                }`}
              >
                <Mail className="w-4 h-4" />
                <span>Inbox</span>
                {contacts.length > 0 && (
                  <span className="absolute right-2 px-1.5 py-0.5 bg-cyan-accent text-black font-extrabold text-[8px] rounded-full">
                    {contacts.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('system')}
                className={`w-full text-left px-4 py-2.5 rounded-lg flex items-center gap-2 border transition ${
                  activeTab === 'system' ? 'bg-cyan-accent/5 border-cyan-accent text-cyan-accent' : 'bg-transparent border-transparent hover:text-white'
                }`}
              >
                <Sliders className="w-4 h-4" />
                <span>Glow System</span>
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 mt-6 select-none flex justify-between items-center">
            <span>ADMIN SECURE</span>
            <button
              onClick={handleLogout}
              className="text-rose-500 hover:underline transition font-bold"
            >
              DISCONNECT
            </button>
          </div>
        </div>

        {/* Content Panel Area */}
        <div className="flex-grow p-8 bg-black/10">
          
          {/* TAB 1: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">System Performance Metrics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-black/40 border border-white/5 rounded-xl font-mono">
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider block">Total Visitor Hits</span>
                  <span className="text-3xl font-extrabold text-white mt-1 block">
                    {analytics.page_views?.count || 412}
                  </span>
                </div>
                <div className="p-5 bg-black/40 border border-white/5 rounded-xl font-mono">
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider block">Resume Decryptions</span>
                  <span className="text-3xl font-extrabold text-cyan-accent mt-1 block">
                    {analytics.resume_downloads?.count || 148}
                  </span>
                </div>
                <div className="p-5 bg-black/40 border border-white/5 rounded-xl font-mono">
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider block">Terminal Inquiries</span>
                  <span className="text-3xl font-extrabold text-white mt-1 block">
                    {contacts.length}
                  </span>
                </div>
              </div>

              {/* Graphical simulation of visitor stats */}
              <div className="p-6 bg-black/40 border border-white/5 rounded-xl">
                <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-4">Traffic Stream Logs (Live mock)</span>
                <svg viewBox="0 0 500 100" className="w-full overflow-visible select-none">
                  {/* Graph Line */}
                  <polyline
                    fill="none"
                    stroke="#00E5FF"
                    strokeWidth="2.5"
                    points="0,80 70,60 140,75 210,40 280,55 350,30 420,45 500,20"
                  />
                  <line x1="0" y1="95" x2="500" y2="95" stroke="rgba(255,255,255,0.08)" />
                </svg>
              </div>
            </div>
          )}

          {/* TAB 2: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Manage Projects</h3>

              {/* CRUD Add Form */}
              <form onSubmit={handleAddProject} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-white/5 rounded-xl bg-black/40 text-xs font-mono">
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">PROJECT TITLE:</span>
                  <input
                    type="text"
                    required
                    value={newProject.title}
                    onChange={e => setNewProject(prev => ({ ...prev, title: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">LINK:</span>
                  <input
                    type="text"
                    value={newProject.link}
                    onChange={e => setNewProject(prev => ({ ...prev, link: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="text-zinc-500">DESCRIPTION:</span>
                  <textarea
                    required
                    value={newProject.description}
                    onChange={e => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent h-20 resize-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">TAGS (COMMA SEPARATED):</span>
                  <input
                    type="text"
                    placeholder="React, TSX, Node"
                    value={newProject.tags}
                    onChange={e => setNewProject(prev => ({ ...prev, tags: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">CATEGORY:</span>
                  <select
                    value={newProject.category}
                    onChange={e => setNewProject(prev => ({ ...prev, category: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="AI">AI</option>
                    <option value="Fullstack">Fullstack</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">STATUS:</span>
                  <select
                    value={newProject.status}
                    onChange={e => setNewProject(prev => ({ ...prev, status: e.target.value as any }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  >
                    <option value="LIVE">LIVE</option>
                    <option value="FEATURED">FEATURED</option>
                    <option value="IN DEVELOPMENT">IN DEVELOPMENT</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">DISPLAY ORDER:</span>
                  <input
                    type="number"
                    value={newProject.order}
                    onChange={e => setNewProject(prev => ({ ...prev, order: Number(e.target.value) }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="md:col-span-2 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO DATABASE</span>
                </button>
              </form>

              {/* CRUD List */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {projects.map((p) => (
                  <div key={p.id || p._id} className="p-4 bg-black/40 border border-white/5 rounded-xl flex justify-between items-center text-xs font-mono">
                    <div>
                      <span className="font-bold text-white uppercase">{p.title}</span>
                      <span className="text-[9px] text-zinc-500 block">CAT_{p.category} | STATUS: {p.status}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteProject(p.id || p._id)}
                      className="p-2 border border-rose-500/20 bg-rose-950/10 text-rose-500 hover:bg-rose-950/30 hover:border-rose-500/40 rounded-lg transition"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SKILLS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Manage Diagnostics Skills</h3>

              {/* CRUD Add Form */}
              <form onSubmit={handleAddSkill} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-white/5 rounded-xl bg-black/40 text-xs font-mono">
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">SKILL NAME:</span>
                  <input
                    type="text"
                    required
                    value={newSkill.name}
                    onChange={e => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">COMPETENCY PERCENTAGE (0-100):</span>
                  <input
                    type="number"
                    max="100"
                    min="0"
                    required
                    value={newSkill.percentage}
                    onChange={e => setNewSkill(prev => ({ ...prev, percentage: Number(e.target.value) }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">CATEGORY:</span>
                  <select
                    value={newSkill.category}
                    onChange={e => setNewSkill(prev => ({ ...prev, category: e.target.value as any }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  >
                    <option value="Frontend">Frontend</option>
                    <option value="Backend">Backend</option>
                    <option value="Database">Database</option>
                    <option value="AI">AI</option>
                    <option value="Cloud">Cloud</option>
                    <option value="DevOps">DevOps</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">EXPERTISE LEVEL:</span>
                  <input
                    type="text"
                    required
                    placeholder="Expert, Advanced..."
                    value={newSkill.level}
                    onChange={e => setNewSkill(prev => ({ ...prev, level: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="md:col-span-2 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO DIAGNOSTICS</span>
                </button>
              </form>

              {/* CRUD List */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {skills.map((s) => (
                  <div key={s.id || s._id} className="p-4 bg-black/40 border border-white/5 rounded-xl flex justify-between items-center text-xs font-mono">
                    <div>
                      <span className="font-bold text-white uppercase">{s.name}</span>
                      <span className="text-[9px] text-zinc-500 block">CAT_{s.category} | RATIO: {s.percentage}% ({s.level})</span>
                    </div>
                    <button
                      onClick={() => handleDeleteSkill(s.id || s._id)}
                      className="p-2 border border-rose-500/20 bg-rose-950/10 text-rose-500 hover:bg-rose-950/30 hover:border-rose-500/40 rounded-lg transition"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: CERTIFICATES */}
          {activeTab === 'certs' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Manage Certificates</h3>

              {/* CRUD Add Form */}
              <form onSubmit={handleAddCert} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-white/5 rounded-xl bg-black/40 text-xs font-mono">
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">CERTIFICATE TITLE:</span>
                  <input
                    type="text"
                    required
                    value={newCert.title}
                    onChange={e => setNewCert(prev => ({ ...prev, title: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">ISSUING ENTITY:</span>
                  <input
                    type="text"
                    required
                    value={newCert.issuer}
                    onChange={e => setNewCert(prev => ({ ...prev, issuer: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">VALID ISSUED DATE:</span>
                  <input
                    type="text"
                    placeholder="YYYY-MM"
                    required
                    value={newCert.date}
                    onChange={e => setNewCert(prev => ({ ...prev, date: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-zinc-500">VERIFICATION CREDENTIAL URL:</span>
                  <input
                    type="text"
                    value={newCert.credentialUrl}
                    onChange={e => setNewCert(prev => ({ ...prev, credentialUrl: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <div className="flex flex-col gap-1.5 md:col-span-2">
                  <span className="text-zinc-500">IMAGE OVERVIEW URL (CLOUDINARY):</span>
                  <input
                    type="text"
                    placeholder="https://cloudinary.com/..."
                    value={newCert.image}
                    onChange={e => setNewCert(prev => ({ ...prev, image: e.target.value }))}
                    className="p-2.5 bg-black border border-white/10 rounded-lg text-white outline-none focus:border-cyan-accent"
                  />
                </div>
                <button
                  type="submit"
                  className="md:col-span-2 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>ADD TO ARCHIVE</span>
                </button>
              </form>

              {/* CRUD List */}
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {certs.map((c) => (
                  <div key={c.id || c._id} className="p-4 bg-black/40 border border-white/5 rounded-xl flex justify-between items-center text-xs font-mono">
                    <div>
                      <span className="font-bold text-white uppercase">{c.title}</span>
                      <span className="text-[9px] text-zinc-500 block">ISSUER: {c.issuer} | ISSUED: {c.date}</span>
                    </div>
                    <button
                      onClick={() => handleDeleteCert(c.id || c._id)}
                      className="p-2 border border-rose-500/20 bg-rose-950/10 text-rose-500 hover:bg-rose-950/30 hover:border-rose-500/40 rounded-lg transition"
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: INBOX MESSAGES */}
          {activeTab === 'inbox' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Terminal Messages Inbox</h3>
              
              <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2">
                {contacts.length === 0 ? (
                  <div className="text-center py-12 text-zinc-500 font-mono text-sm border border-white/5 rounded-xl">
                    No terminal packages received yet.
                  </div>
                ) : (
                  contacts.map((c) => (
                    <div key={c.id || c._id} className="p-5 bg-black/40 border border-white/5 rounded-xl flex flex-col justify-between relative group">
                      <div className="flex justify-between items-start mb-3 font-mono text-xs text-secondary">
                        <div>
                          <span className="font-bold text-white uppercase block">{c.name}</span>
                          <span className="text-zinc-500 text-[10px] mt-0.5 block">{c.email}</span>
                        </div>
                        <span className="text-[10px] text-zinc-600">{new Date(c.date).toLocaleString()}</span>
                      </div>
                      <p className="text-zinc-300 text-xs font-mono bg-black/30 border border-white/5 p-3 rounded-lg leading-relaxed whitespace-pre-wrap">
                        {c.message}
                      </p>
                      <div className="mt-4 flex justify-end">
                        <button
                          onClick={() => handleDeleteContact(c.id || c._id)}
                          className="px-3 py-1.5 text-[10px] font-mono border border-rose-500/20 bg-rose-950/10 text-rose-500 hover:bg-rose-950/20 rounded-lg transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash className="w-3.5 h-3.5" />
                          <span>Wipe message</span>
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 6: SYSTEM GLOW MANAGER */}
          {activeTab === 'system' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-tight">Core System Config overrides</h3>
              
              <div className="p-6 bg-black/40 border border-white/5 rounded-xl space-y-6 font-mono text-xs">
                
                <div className="space-y-3">
                  <span className="text-secondary tracking-widest uppercase block">CYAN GLOW INTENSITY:</span>
                  <div className="flex gap-2">
                    {['low', 'medium', 'high'].map((lvl) => (
                      <button
                        key={lvl}
                        onClick={() => setGlowIntensity(lvl)}
                        className={`px-4 py-2 border rounded-lg transition uppercase tracking-wider cursor-pointer ${
                          glowIntensity === lvl ? 'bg-cyan-accent/15 border-cyan-accent text-cyan-accent' : 'bg-transparent border-white/10 text-secondary'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/5">
                  <span className="text-zinc-500 block uppercase">Diagnostics parameters:</span>
                  <ul className="space-y-1.5 text-[10px] text-zinc-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent" />
                      <span>THEME: LUXURY MONOCHROME (SYSTEM LOCKED)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent" />
                      <span>BORDER RADIUS: 24px (HARD CODED)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent" />
                      <span>GRID SYSTEM: CANVAS ACTIVE</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
export default AdminCMS;
