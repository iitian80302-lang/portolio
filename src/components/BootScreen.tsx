import React, { useEffect, useState } from 'react';

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_SEQUENCE = [
  "BOOTING SUMIT OS v1.0...",
  "LOADING CORE KERNEL MODULES [OK]",
  "INITIALIZING AI COMPILER ENGINE [OK]",
  "CONNECTING NEURAL PROCESSING CORE... STABLE",
  "AUTHENTICATING USER COMPATIBILITY... AUTHORIZED",
  "ESTABLISHING SECURE PORTFOLIO GATEWAY... SECURE",
  "SYSTEM STATUS: ONLINE",
];

export const BootScreen: React.FC<BootScreenProps> = ({ onComplete }) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (currentLineIndex < BOOT_SEQUENCE.length) {
      const lineToType = BOOT_SEQUENCE[currentLineIndex];
      let charIndex = 0;
      setCurrentText("");

      const typingTimer = setInterval(() => {
        if (charIndex < lineToType.length) {
          setCurrentText((prev) => prev + lineToType.charAt(charIndex));
          charIndex++;
        } else {
          clearInterval(typingTimer);
          // Add typed line to static list
          setLines((prev) => [...prev, lineToType]);
          setCurrentLineIndex((prev) => prev + 1);
        }
      }, 25); // Fast typing speed for futuristic terminal feel

      return () => clearInterval(typingTimer);
    } else {
      // Completed typing
      const timeout = setTimeout(() => {
        setIsDone(true);
        setTimeout(onComplete, 800); // Wait for transition fade-out
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [currentLineIndex, onComplete]);

  return (
    <div
      className={`fixed inset-0 bg-black z-[99999] flex flex-col justify-center items-center font-mono p-6 transition-all duration-700 ease-in-out ${
        isDone ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Grid Overlay background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      {/* Scanline CRT overlay */}
      <div className="scanline" />

      {/* Startup Console Frame */}
      <div className="w-full max-w-2xl bg-[#0B0B0B] border border-white/10 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="flex justify-between items-center border-b border-white/5 pb-4 mb-4 text-xs text-secondary">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-accent inline-block animate-pulse" />
            <span>SUMIT_OS_KERNEL.SYS</span>
          </div>
          <div>BOOT SECURE</div>
        </div>

        {/* Console Log Area */}
        <div className="space-y-2 text-sm min-h-[220px] text-zinc-300">
          {lines.map((line, idx) => (
            <div key={idx} className="flex gap-2">
              <span className="text-secondary select-none">&gt;</span>
              <span className={line.includes('SYSTEM STATUS') ? 'text-cyan-accent font-bold' : ''}>
                {line}
              </span>
            </div>
          ))}
          
          {currentLineIndex < BOOT_SEQUENCE.length && (
            <div className="flex gap-2 text-white">
              <span className="text-cyan-accent select-none font-bold">&gt;</span>
              <span>
                {currentText}
                <span className="w-2 h-4 bg-cyan-accent inline-block ml-1 animate-pulse blink-cursor" />
              </span>
            </div>
          )}
        </div>

        {/* Terminal status bar */}
        <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-secondary">
          <div>PROCESS_ID: {Math.floor(Math.random() * 90000) + 10000}</div>
          <button
            onClick={() => {
              setIsDone(true);
              setTimeout(onComplete, 300);
            }}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 hover:text-white transition duration-200 uppercase tracking-widest text-[9px]"
          >
            Skip Boot Sequence
          </button>
        </div>
      </div>
    </div>
  );
};
export default BootScreen;
