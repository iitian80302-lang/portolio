import React, { useState, useEffect } from 'react';
import { BackgroundEffects } from './components/BackgroundEffects.tsx';
import { BootScreen } from './components/BootScreen.tsx';
import { CommandPalette } from './components/CommandPalette.tsx';
import { Hero } from './components/Hero.tsx';
import { AIProfile } from './components/AIProfile.tsx';
import { DiagnosticsCenter } from './components/DiagnosticsCenter.tsx';
import { ProjectDatabase } from './components/ProjectDatabase.tsx';
import { CareerTimeline } from './components/CareerTimeline.tsx';
import { ResumeVault } from './components/ResumeVault.tsx';
import { CertificatesArchive } from './components/CertificatesArchive.tsx';
import { CommTerminal } from './components/CommTerminal.tsx';
import { AdminCMS } from './components/AdminCMS.tsx';
import { Terminal, Shield } from 'lucide-react';

export const App: React.FC = () => {
  const [booting, setBooting] = useState(true);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('home');

  // Track session booting state so it only runs once per browser session
  useEffect(() => {
    const isBooted = sessionStorage.getItem('sumit_os_booted');
    if (isBooted) {
      setBooting(false);
    }
  }, []);

  const handleBootComplete = () => {
    sessionStorage.setItem('sumit_os_booted', 'true');
    setBooting(false);
  };

  // Clock updating loop
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setCurrentTime(date.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Track page scroll percentage and scroll-triggered active nav highlights
  useEffect(() => {
    const handleScroll = () => {
      // Scroll Progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }

      // Active Section tracking
      const sections = ['home', 'about', 'diagnostics', 'projects', 'timeline', 'resume-vault', 'certificates', 'contact', 'admin'];
      let currentActive = 'home';
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of section is close to top viewport boundary
          if (rect.top <= 200 && rect.bottom >= 200) {
            currentActive = sectionId;
            break;
          }
        }
      }
      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Increment Page Views analytics on mount
  useEffect(() => {
    if (!booting) {
      fetch(`${import.meta.env.VITE_API_URL || ''}/api/analytics`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'page_views' })
      }).catch(() => {});
    }
  }, [booting]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerResumeDownload = () => {
    // Scroll directly to vault and initiate decrypt
    scrollToSection('resume-vault');
  };

  if (booting) {
    return <BootScreen onComplete={handleBootComplete} />;
  }

  return (
    <div className="relative min-h-screen bg-black text-white font-sans selection:bg-cyan-accent/20">
      
      {/* Dynamic particles and mouse radar overlays */}
      <BackgroundEffects />

      {/* TOP BAR: Operating System Shell header */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/5 px-6 py-3 flex justify-between items-center text-xs font-mono select-none">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-accent inline-block animate-pulse" />
            <span>SUMIT OS v1.0</span>
          </div>
          <span className="text-zinc-700">|</span>
          <div className="hidden sm:flex items-center gap-2 text-zinc-500">
            <span>● SYSTEM ONLINE</span>
            <span className="text-zinc-700">•</span>
            <span>INDIA</span>
          </div>
        </div>

        {/* Action controllers */}
        <div className="flex items-center gap-4">
          {/* Current clock indicator */}
          <div className="font-bold text-zinc-400">
            {currentTime}
          </div>
          <span className="text-zinc-700">|</span>
          {/* CLI button trigger */}
          <button
            onClick={() => setCmdOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg hover:border-cyan-accent/40 hover:bg-cyan-accent/5 hover:text-cyan-accent transition group cursor-pointer text-[10px] uppercase font-bold"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Cmd+K</span>
          </button>
        </div>
      </header>

      {/* Horizontal Scroll indicator line */}
      <div className="fixed top-[45px] left-0 right-0 h-[1.5px] bg-zinc-800 z-50">
        <div
          className="h-full bg-cyan-accent shadow-[0_0_10px_#00E5FF] transition-all duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Floating Glass navigation bar container */}
      <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 bg-[#0B0B0B]/70 backdrop-blur-lg border border-white/10 px-4 py-2 rounded-full shadow-2xl flex items-center gap-1 font-mono text-[10px] select-none max-w-[95%] overflow-x-auto">
        {[
          { name: 'HOME', anchor: 'home' },
          { name: 'ABOUT', anchor: 'about' },
          { name: 'DIAGNOSTICS', anchor: 'diagnostics' },
          { name: 'PROJECTS', anchor: 'projects' },
          { name: 'TIMELINE', anchor: 'timeline' },
          { name: 'VAULT', anchor: 'resume-vault' },
          { name: 'GALLERY', anchor: 'certificates' },
          { name: 'TERMINAL', anchor: 'contact' },
          { name: 'CMS', anchor: 'admin' },
        ].map((item) => {
          const isCurrent = activeSection === item.anchor;
          return (
            <button
              key={item.anchor}
              onClick={() => scrollToSection(item.anchor)}
              className={`px-3 py-2 rounded-full transition uppercase tracking-wider cursor-pointer whitespace-nowrap ${
                isCurrent
                  ? 'bg-white text-black font-bold'
                  : 'text-secondary hover:text-white hover:bg-white/5'
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Main Sections Body wrapper */}
      <main id="home" className="pt-[46px] pb-32">
        <Hero
          onViewProjects={() => scrollToSection('projects')}
          onDownloadResume={triggerResumeDownload}
        />
        <AIProfile />
        <DiagnosticsCenter />
        <ProjectDatabase />
        <CareerTimeline />
        <ResumeVault onDownloadComplete={() => {}} />
        <CertificatesArchive />
        <CommTerminal />
        <AdminCMS />
      </main>

      {/* Footer System credits */}
      <footer className="py-12 border-t border-white/5 text-center text-xs font-mono text-zinc-600 bg-black z-10 relative">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 select-none">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyan-accent" />
            <span>SUMIT OS SECURITY ACCESS COMPLIANT</span>
          </div>
          <div>© {new Date().getFullYear()} SUMIT. INTELLECTUAL DOMAIN SECURED.</div>
        </div>
      </footer>

      {/* Cmd+K Command palette launcher modal */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onNavigate={scrollToSection}
        onDownloadResume={triggerResumeDownload}
      />
      
    </div>
  );
};
export default App;
