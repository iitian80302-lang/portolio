import React, { useEffect, useState, useRef } from 'react';
import { Download, ArrowDown, Shield } from 'lucide-react';

interface HeroProps {
  onViewProjects: () => void;
  onDownloadResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewProjects, onDownloadResume }) => {
  const [greeting, setGreeting] = useState('');
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Dynamic greeting based on user local time
  useEffect(() => {
    const hours = new Date().getHours();
    let greetText = 'Good Evening, Human.';
    if (hours < 12) greetText = 'Good Morning, Human.';
    else if (hours < 18) greetText = 'Good Afternoon, Human.';

    setGreeting(`${greetText}\nWelcome to SUMIT OS.`);
  }, []);

  // Parallax calculations
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { width, height, left, top } = containerRef.current.getBoundingClientRect();
    const xVal = (e.clientX - left - width / 2) / 30; // Tilt speed divider
    const yVal = (e.clientY - top - height / 2) / 30;
    setParallaxOffset({ x: xVal, y: yVal });
  };

  const handleMouseLeave = () => {
    setParallaxOffset({ x: 0, y: 0 });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[92vh] flex items-center justify-center py-20 px-6 overflow-hidden border-b border-white/5"
    >
      {/* Absolute glow elements strictly in black/monochrome base, subtle blue glow only on active status */}
      <div className="glow-spot bg-cyan-accent/5 w-[400px] h-[400px] top-[10%] right-[10%]" />
      <div className="glow-spot bg-white/5 w-[500px] h-[500px] bottom-[10%] left-[5%]" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* Left Section - Hero Copy */}
        <div className="lg:col-span-7 flex flex-col space-y-8">
          
          {/* Greeting Shell */}
          <div className="font-mono text-xs text-secondary flex items-center gap-2 border border-white/10 px-3 py-1.5 w-fit rounded-full bg-white/5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse" />
            <span className="whitespace-pre-line tracking-widest uppercase">
              {greeting}
            </span>
          </div>

          {/* Large Name */}
          <div className="relative">
            <h1 className="text-7xl md:text-9xl font-extrabold tracking-tighter text-white select-none">
              SUMIT
            </h1>
            <div className="absolute -bottom-2 left-0 w-24 h-[1px] bg-cyan-accent" />
          </div>

          {/* Role Stack */}
          <div className="space-y-2">
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs md:text-sm font-bold tracking-widest font-mono text-zinc-400">
              <span className="flex items-center gap-2 text-white">
                <span className="w-1 h-1 rounded-full bg-cyan-accent" />
                FULL STACK DEVELOPER
              </span>
              <span className="flex items-center gap-2 text-white">
                <span className="w-1 h-1 rounded-full bg-cyan-accent" />
                AI EXPLORER
              </span>
              <span className="flex items-center gap-2 text-white">
                <span className="w-1 h-1 rounded-full bg-cyan-accent" />
                CREATIVE BUILDER
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-secondary text-base md:text-lg max-w-xl leading-relaxed">
            Building intelligent digital experiences through code, creativity, and artificial intelligence. Crafting scalable architectures and AI-driven platforms that solve real-world complexities.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={onViewProjects}
              className="px-8 py-4 bg-white text-black font-semibold rounded-2xl hover:bg-zinc-200 transition duration-300 flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition duration-300" />
            </button>
            <button
              onClick={onDownloadResume}
              className="px-8 py-4 bg-transparent border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/5 hover:border-white/40 transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-cyan-accent" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Right Section - Monochrome Portrait & Floating Tags */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
          
          {/* Faded Background Text */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 text-zinc-900 font-extrabold text-[12rem] tracking-tighter select-none pointer-events-none z-0 leading-none"
            style={{
              transform: `translate(${parallaxOffset.x * 0.5}px, -50%)`,
            }}
          >
            SUMIT
          </div>

          {/* Image & Frame Container */}
          <div
            className="relative w-72 h-96 md:w-80 md:h-[450px] rounded-[32px] border border-white/10 p-2 bg-zinc-900/10 backdrop-blur-md overflow-visible z-10"
            style={{
              transform: `translate(${parallaxOffset.x}px, ${parallaxOffset.y}px)`,
              transition: 'transform 0.1s ease-out'
            }}
          >
            <div className="w-full h-full rounded-[24px] overflow-hidden bg-black relative border border-white/5">
              <img
                src="/portrait.png"
                alt="Sumit Portfolio Monochrome Portrait"
                className="w-full h-full object-cover filter grayscale contrast-125 hover:scale-105 transition-transform duration-[2s] pointer-events-none"
              />
              
              {/* Subtle Scan Lines overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.015)_2px,transparent_2px)] bg-[size:100%_4px] pointer-events-none" />
              
              {/* Cyber Overlay glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            </div>

            {/* Floating Glass Information Tags */}
            
            {/* TAG 1: STATUS */}
            <div
              className="absolute -left-12 top-16 bg-[#0B0B0B]/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-[10px] font-mono flex items-center gap-2 select-none shadow-xl cursor-default"
              style={{
                transform: `translate(${-parallaxOffset.x * 0.4}px, ${-parallaxOffset.y * 0.4}px)`
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-ping" />
              <span className="text-secondary">STATUS:</span>
              <span className="text-white font-bold">AVAILABLE</span>
            </div>

            {/* TAG 2: PROJECTS */}
            <div
              className="absolute -right-10 top-36 bg-[#0B0B0B]/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-[10px] font-mono flex items-center gap-2 select-none shadow-xl cursor-default"
              style={{
                transform: `translate(${-parallaxOffset.x * 0.6}px, ${-parallaxOffset.y * 0.6}px)`
              }}
            >
              <span className="text-secondary">PROJECTS:</span>
              <span className="text-white font-bold">12+</span>
            </div>

            {/* TAG 3: AI MODE */}
            <div
              className="absolute -left-14 bottom-24 bg-[#0B0B0B]/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-[10px] font-mono flex items-center gap-2 select-none shadow-xl cursor-default"
              style={{
                transform: `translate(${-parallaxOffset.x * 0.5}px, ${-parallaxOffset.y * 0.5}px)`
              }}
            >
              <Shield className="w-3.5 h-3.5 text-cyan-accent" />
              <span className="text-secondary">AI MODE:</span>
              <span className="text-cyan-accent font-bold">ACTIVE</span>
            </div>

            {/* TAG 4: LOCATION */}
            <div
              className="absolute -right-8 bottom-12 bg-[#0B0B0B]/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl text-[10px] font-mono flex items-center gap-2 select-none shadow-xl cursor-default"
              style={{
                transform: `translate(${-parallaxOffset.x * 0.3}px, ${-parallaxOffset.y * 0.3}px)`
              }}
            >
              <span className="text-secondary">LOC:</span>
              <span className="text-white font-bold">INDIA</span>
            </div>
            
          </div>
        </div>

      </div>
    </section>
  );
};
export default Hero;
