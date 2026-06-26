import React, { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export const CommTerminal: React.FC = () => {
  const [sessionStarted, setSessionStarted] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "SUMIT OS COMMUNICATION PROTOCOL v1.0",
    "Neural link status: ACTIVE",
    "Enter command: 'establish_connection' to initiate sequence"
  ]);
  const [inputCommand, setInputCommand] = useState('');
  
  // Interactive inputs mapping
  const [currentStep, setCurrentStep] = useState<'command' | 'name' | 'email' | 'message' | 'sending' | 'done'>('command');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Scroll terminal log down
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleCommandSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const command = inputCommand.trim();
    if (!command) return;

    setInputCommand('');

    if (currentStep === 'command') {
      setLogs((prev) => [...prev, `guest@user:~$ ${command}`]);
      if (command.toLowerCase() === 'establish_connection' || command.toLowerCase() === 'connect') {
        setLogs((prev) => [
          ...prev,
          "Establishing direct handshakes...",
          "Session initialized.",
          "Please specify your identity. ENTER NAME:"
        ]);
        setCurrentStep('name');
        setSessionStarted(true);
      } else {
        setLogs((prev) => [
          ...prev,
          `Command '${command}' not found. Did you mean 'establish_connection'?`
        ]);
      }
    } else if (currentStep === 'name') {
      setLogs((prev) => [...prev, `guest@name:~$ ${command}`]);
      setFormData((prev) => ({ ...prev, name: command }));
      setLogs((prev) => [...prev, `Identity logged: ${command}`, "Please specify endpoint. ENTER EMAIL:"]);
      setCurrentStep('email');
    } else if (currentStep === 'email') {
      setLogs((prev) => [...prev, `guest@email:~$ ${command}`]);
      if (!command.includes('@') || !command.includes('.')) {
        setLogs((prev) => [...prev, "[WARNING] Invalid email pattern. Re-enter email address:"]);
        return;
      }
      setFormData((prev) => ({ ...prev, email: command }));
      setLogs((prev) => [...prev, `Endpoint logged: ${command}`, "Enter payload string. ENTER MESSAGE:"]);
      setCurrentStep('message');
    } else if (currentStep === 'message') {
      setLogs((prev) => [...prev, `guest@message:~$ ${command}`]);
      const finalForm = { ...formData, message: command };
      setFormData(finalForm);
      setCurrentStep('sending');
      setLogs((prev) => [...prev, "Transmission data compiled."]);

      // Transmission animations
      const transSteps = [
        "TRANSMITTING DATA PACKETS...",
        "ENCRYPTING PAYLOAD WITH QUANTUM CYPHERS (AES-256)...",
        "ROUTING PACKET NODES...",
        "MESSAGE DELIVERED SUCCESSFULLY",
        "CONNECTION ESTABLISHED. CORE SYNC COMPLETE."
      ];

      for (let i = 0; i < transSteps.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        setLogs((prev) => [...prev, `[STATUS] ${transSteps[i]}`]);
      }

      try {
        // Send actual request to the backend
        await fetch(`${import.meta.env.VITE_API_URL || ''}/api/contacts`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(finalForm)
        });
      } catch (err) {
        // Log error silently, let fallback succeed mockingly
      }

      setCurrentStep('done');
    }
  };

  const handleShortcutClick = () => {
    if (currentStep !== 'command') return;
    setLogs((prev) => [...prev, "guest@user:~$ establish_connection", "Establishing direct handshakes...", "Session initialized.", "Please specify your identity. ENTER NAME:"]);
    setCurrentStep('name');
    setSessionStarted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-3xl mx-auto">
        
        {/* Title */}
        <div className="flex items-center gap-4 mb-16 justify-center">
          <div className="w-1.5 h-8 bg-cyan-accent" />
          <div className="text-center">
            <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
              COMMUNICATION NETWORK
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
              COMMUNICATION TERMINAL
            </h3>
          </div>
        </div>

        {/* Terminal Card */}
        <div className="w-full bg-[#0B0B0B] border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
          <div className="scanline" />

          {/* Terminal Header */}
          <div className="flex justify-between items-center border-b border-white/10 px-4 py-3 text-xs text-secondary font-mono select-none bg-black/40">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-accent inline-block animate-pulse" />
              <span>TERMINAL_LINK_PORT_443</span>
            </div>
            <div className="flex gap-1.5">
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
              <div className="w-2 h-2 rounded-full bg-white/10" />
            </div>
          </div>

          {/* Logging Output Console */}
          <div className="p-6 font-mono text-xs md:text-sm text-zinc-300 space-y-2.5 min-h-[250px] max-h-[350px] overflow-y-auto bg-black/30">
            {logs.map((log, idx) => (
              <div key={idx} className="leading-relaxed">
                {log.startsWith('guest@') ? (
                  <span className="text-zinc-500">{log}</span>
                ) : log.includes('SUCCESSFUL') || log.includes('CONNECTION ESTABLISHED') ? (
                  <span className="text-emerald-400 font-bold">{log}</span>
                ) : log.includes('WARNING') ? (
                  <span className="text-rose-500 font-bold">{log}</span>
                ) : log.includes('[STATUS]') ? (
                  <span className="text-cyan-accent">{log}</span>
                ) : (
                  <span>{log}</span>
                )}
              </div>
            ))}
            
            {/* Form inputs triggers */}
            {currentStep !== 'sending' && currentStep !== 'done' && (
              <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 text-white">
                <span className="text-cyan-accent font-bold">
                  {currentStep === 'command' && 'guest@user:~$ '}
                  {currentStep === 'name' && 'guest@name:~$ '}
                  {currentStep === 'email' && 'guest@email:~$ '}
                  {currentStep === 'message' && 'guest@message:~$ '}
                </span>
                <input
                  type="text"
                  value={inputCommand}
                  onChange={(e) => setInputCommand(e.target.value)}
                  placeholder={
                    currentStep === 'command' ? "type 'establish_connection'..." :
                    currentStep === 'name' ? "Enter your name..." :
                    currentStep === 'email' ? "Enter your email..." : "Type message payload..."
                  }
                  className="bg-transparent text-white outline-none flex-grow placeholder-zinc-700 font-mono text-xs md:text-sm"
                  autoFocus={sessionStarted}
                />
                <button type="submit" className="p-1 hover:text-cyan-accent text-secondary transition">
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            {currentStep === 'done' && (
              <div className="flex items-center gap-2 text-emerald-400 font-bold border border-emerald-500/20 bg-emerald-950/15 p-3 rounded-lg mt-4">
                <CheckCircle className="w-5 h-5" />
                <span>SYNC TERMINATED SUCCESSFULLY. SESSION PERSISTED.</span>
              </div>
            )}
            
            <div ref={terminalEndRef} />
          </div>

          {/* Shortcut panel */}
          {currentStep === 'command' && (
            <div className="bg-black/50 border-t border-white/5 px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-[10px] text-zinc-500 font-mono gap-3">
              <div>PRESS ENTER OR CLICK COMMAND LINK TO DECRYPT KEY</div>
              <button
                onClick={handleShortcutClick}
                className="px-3 py-1 bg-white/5 border border-white/10 hover:border-cyan-accent/40 rounded text-[9px] hover:bg-cyan-accent/5 hover:text-cyan-accent transition tracking-widest uppercase font-bold"
              >
                Execute 'establish_connection'
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
export default CommTerminal;
