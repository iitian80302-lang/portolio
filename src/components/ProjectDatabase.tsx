import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Database, GitBranch } from 'lucide-react';

interface Project {
  id?: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  category: string;
  status: 'LIVE' | 'FEATURED' | 'IN DEVELOPMENT' | 'ARCHIVED';
  order: number;
}

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "SUMIT OS v1.0",
    description: "Autonomous AI-Driven luxury OS Portfolio experience built with React, GSAP, and Node.",
    tags: ["React", "TypeScript", "GSAP", "Express", "Tailwind"],
    link: "https://github.com",
    category: "Frontend",
    status: "FEATURED",
    order: 1
  },
  {
    id: "p2",
    title: "Neural Engine Core",
    description: "Microservice routing orchestration layer built for scale using Golang and gRPC pipelines.",
    tags: ["Go", "gRPC", "Docker", "Redis", "Protobuf"],
    link: "",
    category: "Backend",
    status: "IN DEVELOPMENT",
    order: 2
  },
  {
    id: "p3",
    title: "Cognitive Vision Agent",
    description: "Visual analysis model with real-time detection and automated labeling using PyTorch backend.",
    tags: ["Python", "PyTorch", "OpenCV", "FastAPI"],
    link: "",
    category: "AI",
    status: "LIVE",
    order: 3
  },
  {
    id: "p4",
    title: "SaaS Analytics Compass",
    description: "Multi-tenant tracking console utilizing WebSockets for real-time traffic diagnostic reports.",
    tags: ["Next.js", "PostgreSQL", "Socket.io", "Tailwind"],
    link: "https://github.com",
    category: "Frontend",
    status: "LIVE",
    order: 4
  },
  {
    id: "p5",
    title: "Autonomous Scraping Node",
    description: "Cluster of workers scraping web metrics, synced with n8n automated notifications.",
    tags: ["Node.js", "Puppeteer", "n8n", "MongoDB"],
    link: "",
    category: "AI",
    status: "ARCHIVED",
    order: 5
  }
];

const FILTER_STATUSES = ['ALL', 'LIVE', 'FEATURED', 'IN DEVELOPMENT', 'ARCHIVED'] as const;

// 3D Tilt Wrapper Component for cards
const TiltCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { width, height, left, top } = card.getBoundingClientRect();
    const x = e.clientX - left; // mouse x within card
    const y = e.clientY - top;  // mouse y within card

    const rotateX = -((y / height) - 0.5) * 8; // Max tilt rotate x (8 degrees)
    const rotateY = ((x / width) - 0.5) * 8;  // Max tilt rotate y (8 degrees)

    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`);
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-all duration-200 ease-out select-none ${className}`}
      style={{ transform: transformStyle, transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  );
};

export const ProjectDatabase: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<typeof FILTER_STATUSES[number]>('ALL');
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);

  // Load projects from database API
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || ''}/api/projects`)
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      })
      .catch(() => {
        // Fallback silently to defaults
      });
  }, []);

  const filteredProjects = selectedStatus === 'ALL'
    ? projects
    : projects.filter((p) => p.status === selectedStatus);

  // Helper to color project status badges
  const getBadgeColors = (status: Project['status']) => {
    switch (status) {
      case 'LIVE':
        return 'border-emerald-500/30 bg-emerald-950/20 text-emerald-400';
      case 'FEATURED':
        return 'border-cyan-accent/30 bg-cyan-accent/5 text-cyan-accent';
      case 'IN DEVELOPMENT':
        return 'border-amber-500/30 bg-amber-950/20 text-amber-400';
      case 'ARCHIVED':
        return 'border-zinc-700 bg-zinc-900/40 text-zinc-500';
      default:
        return 'border-white/10 bg-white/5 text-secondary';
    }
  };

  return (
    <section id="projects" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-1.5 h-8 bg-cyan-accent" />
          <div>
            <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
              DEPLOYED ASSETS
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
              PROJECT DATABASE
            </h3>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-white/5">
          {FILTER_STATUSES.map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 text-xs font-mono rounded-lg border transition uppercase tracking-wider cursor-pointer ${
                selectedStatus === status
                  ? 'bg-white/10 border-white text-white font-bold'
                  : 'bg-white/5 border-white/10 text-secondary hover:border-white/20 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {filteredProjects.map((project, index) => {
            // Distribute bento sizes (first 2 projects are larger layout items)
            const isWide = index % 3 === 0;
            const bentoSpan = isWide ? 'md:col-span-4' : 'md:col-span-2';

            return (
              <TiltCard key={project.id || index} className={`${bentoSpan}`}>
                <div className="glass-card p-6 h-full flex flex-col justify-between group border border-white/10 relative overflow-hidden">
                  
                  {/* Subtle Grid overlay within card */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                  {/* Header: Project status and badge icon */}
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <span className={`text-[9px] font-mono border px-2.5 py-0.5 rounded-full uppercase font-bold tracking-widest ${getBadgeColors(project.status)}`}>
                        {project.status}
                      </span>
                      <div className="flex gap-2">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:text-cyan-accent text-zinc-400 transition"
                          >
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                        <span className="p-2 bg-white/5 border border-white/10 rounded-xl text-zinc-600 transition">
                          <GitBranch className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Metadata & Description */}
                    <div className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest mb-2 flex items-center gap-1">
                      <Database className="w-3 h-3" />
                      <span>CAT_{project.category}</span>
                    </div>

                    <h4 className="text-xl font-bold tracking-tight text-white uppercase group-hover:text-cyan-accent transition duration-300">
                      {project.title}
                    </h4>
                    <p className="text-secondary text-sm mt-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Footer Tags list */}
                  <div className="mt-8 pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-black/40 border border-white/5 rounded text-[10px] font-mono text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center text-[9px] font-mono text-secondary pt-2">
                      <span>ASSET_REF: OS_0{index + 1}</span>
                      <span className="text-zinc-600">ORDER_V: {project.order}</span>
                    </div>
                  </div>

                </div>
              </TiltCard>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default ProjectDatabase;
