import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sliders } from 'lucide-react';

interface Skill {
  id?: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'AI' | 'Cloud' | 'DevOps';
  percentage: number;
  level: string;
}

const DEFAULT_SKILLS: Skill[] = [
  { name: "React / Next.js", category: "Frontend", percentage: 95, level: "Expert" },
  { name: "TypeScript", category: "Frontend", percentage: 92, level: "Expert" },
  { name: "Tailwind CSS", category: "Frontend", percentage: 98, level: "Expert" },
  { name: "Framer Motion / GSAP", category: "Frontend", percentage: 88, level: "Advanced" },
  { name: "Node.js / Express", category: "Backend", percentage: 88, level: "Advanced" },
  { name: "Golang / gRPC", category: "Backend", percentage: 78, level: "Intermediate" },
  { name: "REST / GraphQL APIs", category: "Backend", percentage: 90, level: "Expert" },
  { name: "MongoDB / Mongoose", category: "Database", percentage: 85, level: "Advanced" },
  { name: "PostgreSQL / Prisma", category: "Database", percentage: 82, level: "Advanced" },
  { name: "AI Agentic Workflows", category: "AI", percentage: 90, level: "Expert" },
  { name: "n8n Automations", category: "AI", percentage: 95, level: "Expert" },
  { name: "LangChain & VectorDBs", category: "AI", percentage: 80, level: "Advanced" },
  { name: "Docker / Containerization", category: "Cloud", percentage: 80, level: "Advanced" },
  { name: "AWS Cloud Stack", category: "Cloud", percentage: 75, level: "Advanced" },
  { name: "CI/CD & GitHub Actions", category: "DevOps", percentage: 82, level: "Advanced" },
  { name: "Vercel / Render / Linux", category: "DevOps", percentage: 88, level: "Advanced" }
];

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'AI', 'Cloud', 'DevOps'] as const;

// Radar Chart Category metrics
const RADAR_METRICS = [
  { name: 'Frontend', score: 95, angle: -Math.PI / 2 },
  { name: 'Backend', score: 88, angle: -Math.PI / 6 },
  { name: 'Database', score: 85, angle: Math.PI / 6 },
  { name: 'DevOps', score: 82, angle: Math.PI / 2 },
  { name: 'Cloud', score: 78, angle: (5 * Math.PI) / 6 },
  { name: 'AI', score: 92, angle: (7 * Math.PI) / 6 },
];

export const DiagnosticsCenter: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<typeof CATEGORIES[number]>('All');
  const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS);
  const [activeRadarIndex, setActiveRadarIndex] = useState<number | null>(null);

  // Fetch updated skills from backend if online
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || ''}/api/skills`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setSkills(data);
        }
      })
      .catch(() => {
        // Fallback silently to defaults
      });
  }, []);

  const filteredSkills = selectedCat === 'All'
    ? skills
    : skills.filter((s) => s.category === selectedCat);

  // Radar SVG constants
  const center = 160;
  const radius = 100;

  // Generate Hexagon grid background paths for the Radar
  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const gridPolygons = levels.map((lvl) => {
    return RADAR_METRICS.map((m) => {
      const x = center + radius * lvl * Math.cos(m.angle);
      const y = center + radius * lvl * Math.sin(m.angle);
      return `${x},${y}`;
    }).join(' ');
  });

  // Calculate coordinates for user skills polygon path
  const userPolygonPath = RADAR_METRICS.map((m) => {
    const x = center + radius * (m.score / 100) * Math.cos(m.angle);
    const y = center + radius * (m.score / 100) * Math.sin(m.angle);
    return `${x},${y}`;
  }).join(' ');

  return (
    <section id="diagnostics" className="py-24 px-6 border-b border-white/5 bg-black relative overflow-hidden">
      
      {/* Background neon visual indicators */}
      <div className="glow-spot bg-cyan-accent/5 w-[350px] h-[350px] top-[30%] -left-[10%]" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-1.5 h-8 bg-cyan-accent" />
          <div>
            <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
              SYSTEM CAPABILITIES
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
              AI DIAGNOSTICS CENTER
            </h3>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-white/5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 text-xs font-mono rounded-lg border transition uppercase tracking-wider cursor-pointer ${
                selectedCat === cat
                  ? 'bg-cyan-accent/10 border-cyan-accent text-cyan-accent font-bold shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                  : 'bg-white/5 border-white/10 text-secondary hover:border-white/20 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT: Radar Chart Display Panel */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 bg-[#0B0B0B]/60 backdrop-blur-md border border-white/10 rounded-[24px]">
            <div className="text-center mb-6">
              <span className="text-[10px] font-mono text-cyan-accent tracking-widest flex items-center gap-2 justify-center">
                <Sliders className="w-3.5 h-3.5" />
                NEURAL CAPABILITY PROFILE
              </span>
              <h4 className="text-sm font-mono text-white mt-1 uppercase font-bold">Vector Matrix</h4>
            </div>

            {/* SVG Interactive Radar Component */}
            <svg width="320" height="320" className="mx-auto select-none overflow-visible">
              {/* Radial Hexagon web grids */}
              {gridPolygons.map((points, idx) => (
                <polygon
                  key={idx}
                  points={points}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.04)"
                  strokeWidth="1"
                />
              ))}

              {/* Spider axes lines */}
              {RADAR_METRICS.map((m, idx) => {
                const x = center + radius * Math.cos(m.angle);
                const y = center + radius * Math.sin(m.angle);
                return (
                  <line
                    key={idx}
                    x1={center}
                    y1={center}
                    x2={x}
                    y2={y}
                    stroke="rgba(255, 255, 255, 0.05)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Skill Area Polygon */}
              <motion.polygon
                points={userPolygonPath}
                fill="rgba(0, 229, 255, 0.06)"
                stroke="#00E5FF"
                strokeWidth="2"
                initial={{ scale: 0.1, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />

              {/* Vertices handles / interactive glowing circles */}
              {RADAR_METRICS.map((m, idx) => {
                const x = center + radius * (m.score / 100) * Math.cos(m.angle);
                const y = center + radius * (m.score / 100) * Math.sin(m.angle);
                const isActive = activeRadarIndex === idx;

                return (
                  <g key={idx} onMouseEnter={() => setActiveRadarIndex(idx)} onMouseLeave={() => setActiveRadarIndex(null)}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? "6" : "4"}
                      fill={isActive ? "#00E5FF" : "#FFFFFF"}
                      className="cursor-pointer transition-all duration-300"
                    />
                    {isActive && (
                      <circle
                        cx={x}
                        cy={y}
                        r="12"
                        fill="none"
                        stroke="#00E5FF"
                        strokeWidth="1"
                        className="animate-ping"
                      />
                    )}
                  </g>
                );
              })}

              {/* Radar metric labels */}
              {RADAR_METRICS.map((m, idx) => {
                const offsetRadius = radius + 22;
                const x = center + offsetRadius * Math.cos(m.angle);
                const y = center + offsetRadius * Math.sin(m.angle);
                
                // Text anchor adjustment based on quadrant
                let textAnchor: 'middle' | 'start' | 'end' = 'middle';
                if (Math.cos(m.angle) > 0.1) textAnchor = 'start';
                if (Math.cos(m.angle) < -0.1) textAnchor = 'end';

                return (
                  <text
                    key={idx}
                    x={x}
                    y={y + 4}
                    fill={activeRadarIndex === idx ? "#00E5FF" : "#A1A1AA"}
                    fontSize="10"
                    fontFamily="Space Mono"
                    textAnchor={textAnchor}
                    className="font-semibold uppercase transition-colors duration-300 select-none"
                  >
                    {m.name} ({m.score}%)
                  </text>
                );
              })}
            </svg>
          </div>

          {/* RIGHT: Progress Sliders & Expertise Meters */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Meta Counters */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-[#0B0B0B]/40 border border-white/5 rounded-xl font-mono text-center">
                <span className="block text-2xl font-bold text-white">
                  {skills.length}
                </span>
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider mt-1 block">
                  Analyzed Vertices
                </span>
              </div>
              <div className="p-4 bg-[#0B0B0B]/40 border border-white/5 rounded-xl font-mono text-center">
                <span className="block text-2xl font-bold text-cyan-accent">
                  90.8%
                </span>
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider mt-1 block">
                  Avg Competency
                </span>
              </div>
              <div className="p-4 bg-[#0B0B0B]/40 border border-white/5 rounded-xl font-mono text-center">
                <span className="block text-2xl font-bold text-white">
                  ACTIVE
                </span>
                <span className="text-[9px] text-zinc-500 uppercase tracking-wider mt-1 block">
                  Diagnostic State
                </span>
              </div>
            </div>

            {/* Skill list container */}
            <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
              {filteredSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-[#0B0B0B]/40 border border-white/5 p-4 rounded-xl hover:border-white/10 transition duration-300 relative group"
                >
                  <div className="flex justify-between items-center text-sm mb-2">
                    <span className="font-semibold text-white tracking-wide flex items-center gap-2">
                      <Cpu className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-accent transition duration-300" />
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-secondary flex items-center gap-2">
                      <span className="text-[10px] bg-white/5 px-2 py-0.5 border border-white/10 rounded text-zinc-400">
                        {skill.level}
                      </span>
                      <span className="font-bold text-white">{skill.percentage}%</span>
                    </span>
                  </div>

                  {/* Slider Progress Indicator */}
                  <div className="w-full h-1.5 bg-black border border-white/5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-cyan-accent rounded-full"
                      style={{ originX: 0 }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: idx * 0.05, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
export default DiagnosticsCenter;
