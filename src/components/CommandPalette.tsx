import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, CornerDownLeft, X, Sparkles } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onDownloadResume: () => void;
}

const BASE_COMMANDS = [
  { text: '/goto home', desc: 'Navigate to Hero Home' },
  { text: '/goto about', desc: 'Navigate to AI Profile About' },
  { text: '/goto skills', desc: 'Navigate to Diagnostic Skills Center' },
  { text: '/goto projects', desc: 'Navigate to Projects Bento Grid' },
  { text: '/goto timeline', desc: 'Navigate to Career Timeline' },
  { text: '/goto vault', desc: 'Navigate to Secure Resume Vault' },
  { text: '/goto contact', desc: 'Navigate to Terminal Contact Form' },
  { text: '/resume download', desc: 'Download Resume PDF' },
  { text: '/status', desc: 'Inspect sumit-os system statistics' },
  { text: '/ask [prompt]', desc: 'Ask AI assistant a portfolio question' },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onDownloadResume,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [suggestions, setSuggestions] = useState(BASE_COMMANDS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Filter suggestions based on input
    if (inputVal === '') {
      setSuggestions(BASE_COMMANDS);
      return;
    }

    if (inputVal.startsWith('/ask ')) {
      setSuggestions([{ text: inputVal, desc: 'Press Enter to submit question to AI Assistant' }]);
      return;
    }

    const filtered = BASE_COMMANDS.filter((cmd) =>
      cmd.text.toLowerCase().includes(inputVal.toLowerCase()) ||
      cmd.desc.toLowerCase().includes(inputVal.toLowerCase())
    );
    setSuggestions(filtered);
    setActiveIdx(0);
  }, [inputVal]);

  // Handle hotkeys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggling
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCommandRun = async (commandStr: string) => {
    const cmdClean = commandStr.trim();
    if (!cmdClean) return;

    // Log command typed
    setTerminalLogs((prev) => [...prev, `sumit-os@user:~$ ${cmdClean}`]);

    if (cmdClean.startsWith('/goto ')) {
      const section = cmdClean.replace('/goto ', '');
      let targetId = section;
      if (section === 'skills') targetId = 'diagnostics';
      if (section === 'vault') targetId = 'resume-vault';
      
      const element = document.getElementById(targetId);
      if (element) {
        onNavigate(targetId);
        setTerminalLogs((prev) => [...prev, `[SYSTEM] Scrolled to target: ${targetId}`]);
        setTimeout(onClose, 400);
      } else {
        setTerminalLogs((prev) => [...prev, `[ERROR] Target section '${targetId}' not resolved.`]);
      }
    } else if (cmdClean === '/resume download') {
      onDownloadResume();
      setTerminalLogs((prev) => [...prev, `[SYSTEM] Resume download package compiled and dispatched.`]);
    } else if (cmdClean === '/status') {
      const statuses = [
        `SYSTEM CORE: ONLINE`,
        `COMPILER: TSX / ES2022`,
        `ROUTING LAYER: REACT ROUTER & COMPASS`,
        `ACTIVE CONTEXT: IN DIA (GMT +5:30)`,
        `CPU NEURAL LOAD: 1.04%`
      ];
      setTerminalLogs((prev) => [...prev, ...statuses]);
    } else if (cmdClean.startsWith('/ask ')) {
      const prompt = cmdClean.replace('/ask ', '');
      setAiLoading(true);
      setTerminalLogs((prev) => [...prev, `[AI COMPILER] Querying LLM Subagent...`]);

      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/ai-assistant`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt })
        });
        const data = await response.json();
        setTerminalLogs((prev) => [...prev, `[AI ANSWER] ${data.answer || 'No payload returned.'}`]);
      } catch (err) {
        setTerminalLogs((prev) => [...prev, `[ERROR] AI assistant neural connection timeout.`]);
      } finally {
        setAiLoading(false);
      }
    } else {
      setTerminalLogs((prev) => [...prev, `[ERROR] Command '${cmdClean}' unrecognized. Use /goto, /resume, /status, or /ask.`]);
    }

    setInputVal('');
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (suggestions[activeIdx]) {
        if (suggestions[activeIdx].text.startsWith('/ask ') && !inputVal.startsWith('/ask ')) {
          setInputVal('/ask ');
        } else {
          handleCommandRun(suggestions[activeIdx].text);
        }
      } else {
        handleCommandRun(inputVal);
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-[15vh] px-4">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="w-full max-w-2xl bg-[#0B0B0B]/90 border border-white/10 rounded-2xl overflow-hidden relative shadow-[0_0_50px_rgba(0,229,255,0.05)] z-10"
        >
          {/* Input field wrapper */}
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-4">
            <Terminal className="w-5 h-5 text-cyan-accent" />
            <input
              type="text"
              autoFocus
              placeholder="Type a command (/goto, /ask, /status)..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={onKeyDown}
              className="bg-transparent text-white text-base outline-none flex-grow placeholder-zinc-500 font-mono"
            />
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/5 rounded text-secondary hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Console Logs */}
          {terminalLogs.length > 0 && (
            <div className="max-h-40 overflow-y-auto bg-black/40 px-4 py-3 border-b border-white/5 font-mono text-xs space-y-1 text-zinc-400">
              {terminalLogs.map((log, idx) => (
                <div key={idx} className="leading-relaxed whitespace-pre-wrap">
                  {log.startsWith('sumit-os@user') ? (
                    <span className="text-zinc-500">{log}</span>
                  ) : log.startsWith('[ERROR]') ? (
                    <span className="text-rose-500">{log}</span>
                  ) : log.startsWith('[AI ANSWER]') ? (
                    <span className="text-cyan-accent">{log}</span>
                  ) : (
                    <span>{log}</span>
                  )}
                </div>
              ))}
              {aiLoading && (
                <div className="flex items-center gap-2 text-cyan-accent animate-pulse">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  <span>AI SUB-AGENT COMPILING RESPONSE...</span>
                </div>
              )}
            </div>
          )}

          {/* Command Recommendations */}
          <div ref={listRef} className="max-h-60 overflow-y-auto p-2">
            <div className="px-3 py-1.5 text-[10px] text-zinc-500 uppercase tracking-wider font-mono">
              Suggested Directives
            </div>
            {suggestions.length === 0 ? (
              <div className="px-3 py-4 text-sm text-zinc-500 font-mono">
                No matching system command. Use <code className="text-cyan-accent">/ask [query]</code> to invoke AI.
              </div>
            ) : (
              suggestions.map((cmd, idx) => (
                <div
                  key={cmd.text}
                  onClick={() => {
                    if (cmd.text.startsWith('/ask ') && !inputVal.startsWith('/ask ')) {
                      setInputVal('/ask ');
                    } else {
                      handleCommandRun(cmd.text);
                    }
                  }}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition font-mono ${
                    idx === activeIdx
                      ? 'bg-white/5 border-l-2 border-cyan-accent text-white'
                      : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold">{cmd.text}</span>
                    <span className="text-xs text-zinc-500 mt-0.5">{cmd.desc}</span>
                  </div>
                  {idx === activeIdx && (
                    <span className="text-[10px] text-cyan-accent bg-cyan-accent/10 px-2 py-0.5 rounded flex items-center gap-1">
                      <span>Enter</span>
                      <CornerDownLeft className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer controls */}
          <div className="bg-black/50 border-t border-white/5 px-4 py-2 flex justify-between items-center text-[10px] text-zinc-500 font-mono">
            <div>USE ↑↓ TO NAVIGATE, ENTER TO EXECUTE</div>
            <div>ESC TO DISCONNECT</div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
export default CommandPalette;
