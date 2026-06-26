import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Download, FileText, CheckCircle2 } from 'lucide-react';

interface ResumeVaultProps {
  onDownloadComplete: () => void;
}

export const ResumeVault: React.FC<ResumeVaultProps> = ({ onDownloadComplete }) => {
  const [vaultUnlocked, setVaultUnlocked] = useState(false);
  const [decryptProgress, setDecryptProgress] = useState(0);
  const [isDecrypting, setIsDecrypting] = useState(false);
  const [downloadCount, setDownloadCount] = useState(148);

  // Fetch actual download counts from API
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || ''}/api/analytics`)
      .then(res => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then(data => {
        if (data && data.resume_downloads) {
          setDownloadCount(data.resume_downloads.count);
        }
      })
      .catch(() => {});
  }, [decryptProgress]);

  const handleVaultAccess = () => {
    if (isDecrypting) return;
    
    setIsDecrypting(true);
    let progress = 0;
    
    const interval = setInterval(() => {
      progress += 5;
      setDecryptProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setVaultUnlocked(true);
        setIsDecrypting(false);
        
        // Log analytics event
        fetch(`${import.meta.env.VITE_API_URL || ''}/api/analytics`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ key: 'resume_downloads' })
        })
        .then(() => {
          setDownloadCount(prev => prev + 1);
        })
        .catch(() => {});

        // Mock PDF file download
        const resumeText = `SUMIT - FULL STACK DEVELOPER & AI EXPLORER
================================================
Location: India
Email: sumit@example.com
Tagline: Building intelligent digital experiences through code, creativity, and AI.

EXPERIENCE:
- Senior Developer - AI Solutions (2025-Present)
- Full Stack Developer - Freelance (2023-2025)

SKILLS:
- Frontend: React, Next.js, TS, Tailwind, GSAP, Framer Motion
- Backend: Node, Express, Go, gRPC
- Database: MongoDB, PostgreSQL
- AI/Automation: n8n, LangChain, OpenAI APIs

This is a certified digital copy of Sumit's Resume.`;
        
        const blob = new Blob([resumeText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'SUMIT_RESUME_v1.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        if (onDownloadComplete) onDownloadComplete();
      }
    }, 80);
  };

  return (
    <section id="resume-vault" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16 justify-between">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-8 bg-cyan-accent" />
            <div>
              <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
                VERIFIED ARCHIVES
              </h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
                AI RESUME VAULT
              </h3>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-zinc-500 border border-white/10 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-cyan-accent inline-block animate-pulse" />
            <span>VAULT STATUS: SECURE</span>
          </div>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT COLUMN: PDF View Mockup */}
          <div className="lg:col-span-5 bg-[#0B0B0B]/80 border border-white/10 rounded-[24px] p-6 relative overflow-hidden flex flex-col justify-between min-h-[420px]">
            <div className="scanline" />

            {/* Document Header details */}
            <div className="flex justify-between items-center text-[10px] font-mono text-secondary border-b border-white/5 pb-3 mb-4 select-none">
              <span className="flex items-center gap-1">
                <FileText className="w-3.5 h-3.5 text-cyan-accent" />
                SUMIT_RESUME_V1.PDF
              </span>
              <span>12.4 KB</span>
            </div>

            {/* Mock PDF preview page visual representation */}
            <div className="flex-grow flex flex-col space-y-4 bg-black/60 border border-white/5 rounded-xl p-4 font-mono text-[9px] text-zinc-600 relative overflow-hidden select-none">
              
              <div className="flex justify-between items-center border-b border-zinc-900 pb-2">
                <span className="text-zinc-400 font-bold text-[10px]">SUMIT</span>
                <span>FULL STACK ENGR</span>
              </div>
              
              <div className="space-y-1.5 pt-2">
                <span className="text-zinc-500 block font-semibold text-[8px] uppercase">Profile summary</span>
                <div className="w-full h-2 bg-zinc-900 rounded" />
                <div className="w-5/6 h-2 bg-zinc-900 rounded" />
              </div>

              <div className="space-y-1.5">
                <span className="text-zinc-500 block font-semibold text-[8px] uppercase">Core competence diagnostics</span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-4 bg-zinc-900/60 rounded flex items-center px-1.5 text-zinc-500">REACT / TYPESCRIPT: 95%</div>
                  <div className="h-4 bg-zinc-900/60 rounded flex items-center px-1.5 text-zinc-500">NODE / EXPRESS: 88%</div>
                  <div className="h-4 bg-zinc-900/60 rounded flex items-center px-1.5 text-zinc-500">AI WORKFLOWS: 90%</div>
                  <div className="h-4 bg-zinc-900/60 rounded flex items-center px-1.5 text-zinc-500">CLOUD DEPLOY: 80%</div>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <span className="text-zinc-500 block font-semibold text-[8px] uppercase">Experience chronology</span>
                <div className="w-full h-12 bg-zinc-900/40 rounded p-2 space-y-1">
                  <div className="flex justify-between text-zinc-500">
                    <span className="font-bold text-[8px]">AI SOLUTIONS LEAD</span>
                    <span>2025-2026</span>
                  </div>
                  <div className="w-2/3 h-1.5 bg-zinc-900 rounded" />
                </div>
              </div>

              {/* Scanning visual overlay */}
              <div className="absolute inset-x-0 top-0 h-0.5 bg-cyan-accent/40 shadow-[0_0_10px_#00E5FF] animate-scan" />
            </div>

            {/* Document metadata footer */}
            <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[8px] font-mono text-zinc-500 select-none">
              <span>SHA256: 4f981e...91ab</span>
              <span>VER: SUMIT_OS_1.0</span>
            </div>
          </div>

          {/* RIGHT COLUMN: Authentication / Decrypt interface */}
          <div className="lg:col-span-7 bg-[#0B0B0B]/40 border border-white/10 rounded-[24px] p-8 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Shield Status indicator */}
              <div className="flex items-center gap-4">
                <div className={`p-4 rounded-2xl border ${vaultUnlocked ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-rose-950/20 border-rose-500/30'} transition-all`}>
                  {vaultUnlocked ? (
                    <Unlock className="w-8 h-8 text-emerald-400" />
                  ) : (
                    <Lock className="w-8 h-8 text-rose-400" />
                  )}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white uppercase font-mono">
                    {vaultUnlocked ? 'Decryption Complete' : 'Vault File Encrypted'}
                  </h4>
                  <span className="text-xs text-secondary font-mono">
                    {vaultUnlocked ? 'SECURITY CLEARANCE: ACCESS APPROVED' : 'SECURITY LEVEL: EXTREME'}
                  </span>
                </div>
              </div>

              {/* Descriptions & info specs */}
              <p className="text-secondary text-sm leading-relaxed">
                Sumit's CV dossier contains verified professional credentials, project summaries, and client references. Access requires local decryption simulation validation.
              </p>

              {/* Specs parameters lists */}
              <div className="grid grid-cols-2 gap-4 bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-[10px] text-zinc-400">
                <div>
                  <span className="text-secondary block">LAST UPDATED:</span>
                  <span className="text-white font-bold">2026-06-20</span>
                </div>
                <div>
                  <span className="text-secondary block">DOWNLOAD COUNT:</span>
                  <span className="text-cyan-accent font-bold">{downloadCount} downloads</span>
                </div>
                <div>
                  <span className="text-secondary block">FILE SIZE:</span>
                  <span className="text-white font-bold">~1.2 MB</span>
                </div>
                <div>
                  <span className="text-secondary block">ENCRYPTION:</span>
                  <span className="text-white font-bold">AES-256 GCM</span>
                </div>
              </div>
            </div>

            {/* Decryption status panel */}
            <div className="mt-8 space-y-4">
              
              {/* Progress bar displayed when decrypting */}
              <AnimatePresence>
                {isDecrypting && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-2 overflow-hidden"
                  >
                    <div className="flex justify-between font-mono text-xs text-cyan-accent">
                      <span>DECRYPTING VAULT KEY...</span>
                      <span>{decryptProgress}%</span>
                    </div>
                    <div className="w-full h-1 bg-black rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-cyan-accent transition-all duration-75" style={{ width: `${decryptProgress}%` }} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Decrypt Trigger Button */}
              {vaultUnlocked ? (
                <div className="flex items-center gap-2 p-4 bg-emerald-950/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-mono select-none">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>DECRYPTION SUCCESSFUL. FILE DOWNLOAD STARTED AUTOMATICALLY.</span>
                </div>
              ) : (
                <button
                  onClick={handleVaultAccess}
                  disabled={isDecrypting}
                  className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 transition font-mono font-bold tracking-wider cursor-pointer ${
                    isDecrypting
                      ? 'bg-zinc-900 border border-zinc-800 text-zinc-500'
                      : 'bg-white hover:bg-zinc-200 text-black'
                  }`}
                >
                  <Download className="w-5 h-5 text-cyan-accent" />
                  <span>{isDecrypting ? 'DECRYPTING CORE...' : 'DECRYPT & DOWNLOAD RESUME'}</span>
                </button>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default ResumeVault;
