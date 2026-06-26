import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Award, CheckCircle } from 'lucide-react';

interface TimelineEvent {
  year: string;
  type: 'Education' | 'Projects' | 'Achievements' | 'Certifications' | 'Milestones';
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<any>;
}

const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: "2026 Q1",
    type: "Certifications",
    title: "Google Generative AI Developer",
    subtitle: "Google Cloud Platform Credentials",
    description: "Successfully validated engineering competencies in generative prompt pipelines, vector indexes, and agent orchestration frameworks.",
    icon: Award
  },
  {
    year: "2025 Q3",
    type: "Projects",
    title: "Established SUMIT OS platform",
    subtitle: "Lead Portfolio Orchestration System",
    description: "Designed a premium luxury developer portfolio platform, integrating live APIs, mock local backups, and n8n webhooks for complete pipeline tracking.",
    icon: Briefcase
  },
  {
    year: "2025 Q2",
    type: "Achievements",
    title: "n8n Integration Master",
    subtitle: "Workflow Automation Hackathon",
    description: "Won second place in a developer community hackathon by building a distributed lead and analytics dashboard system synced entirely via n8n nodes.",
    icon: Award
  },
  {
    year: "2024 Q4",
    type: "Education",
    title: "B.Tech Computer Science Core",
    subtitle: "Graduation Milestones",
    description: "Completed formal training with deep focus in distributed systems, web architectures, neural networks, and structured database setups.",
    icon: GraduationCap
  },
  {
    year: "2023 Q2",
    type: "Milestones",
    title: "First Open Source Release",
    subtitle: "Distributed Scraping Workers Cluster",
    description: "Open-sourced an autonomous cluster of scraping workers that process website indexes in parallel, gaining 150+ stars on GitHub.",
    icon: CheckCircle
  }
];

export const CareerTimeline: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Set up scroll tracking for the timeline line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  // Smooth out the scroll animation values
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} id="timeline" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-20 justify-center">
          <div className="w-1.5 h-8 bg-cyan-accent" />
          <div className="text-center md:text-left">
            <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
              SYSTEM CHRONOLOGY
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
              CAREER TIMELINE
            </h3>
          </div>
        </div>

        {/* Timeline wrapper */}
        <div className="relative">
          
          {/* Vertical Grid center line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-zinc-800" />

          {/* Glowing Animated Progress line overlay */}
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-cyan-accent shadow-[0_0_10px_rgba(0,229,255,0.8)] z-10"
          />

          {/* Timeline Events list */}
          <div className="space-y-12">
            {TIMELINE_DATA.map((event, idx) => {
              const EventIcon = event.icon;
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative flex flex-col md:flex-row md:items-center">
                  
                  {/* Left Column (Even index gets text, Odd index gets spacer on large screens) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right ${isEven ? 'block' : 'md:invisible md:pointer-events-none'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-6 border border-white/10"
                      >
                        <span className="font-mono text-xs text-cyan-accent bg-cyan-accent/5 border border-cyan-accent/20 px-2 py-0.5 rounded uppercase font-bold">
                          {event.type}
                        </span>
                        <h4 className="text-lg font-bold text-white mt-3 uppercase">{event.title}</h4>
                        <h5 className="text-xs text-zinc-500 font-mono mt-1">{event.subtitle}</h5>
                        <p className="text-zinc-400 text-sm mt-3 leading-relaxed">{event.description}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* Icon Node Indicator Badge */}
                  <div className="absolute left-1 md:left-1/2 transform -translate-x-[11px] md:-translate-x-1/2 w-8 h-8 rounded-full border-2 border-zinc-800 bg-[#0B0B0B] flex items-center justify-center z-20 hover:border-cyan-accent hover:shadow-[0_0_10px_rgba(0,229,255,0.6)] transition duration-300 group">
                    <EventIcon className="w-3.5 h-3.5 text-zinc-500 group-hover:text-cyan-accent transition duration-300" />
                  </div>

                  {/* Year text badge placed right next to center circle */}
                  <div className="absolute left-12 md:left-1/2 md:transform md:-translate-x-1/2 text-xs font-mono font-bold tracking-widest text-secondary md:-mt-14 z-30 select-none bg-black px-2 py-0.5 border border-white/5 rounded">
                    {event.year}
                  </div>

                  {/* Right Column (Odd index gets text, Even index gets spacer) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-12 ${!isEven ? 'block' : 'md:invisible md:pointer-events-none'}`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                        className="glass-card p-6 border border-white/10"
                      >
                        <span className="font-mono text-xs text-cyan-accent bg-cyan-accent/5 border border-cyan-accent/20 px-2 py-0.5 rounded uppercase font-bold">
                          {event.type}
                        </span>
                        <h4 className="text-lg font-bold text-white mt-3 uppercase">{event.title}</h4>
                        <h5 className="text-xs text-zinc-500 font-mono mt-1">{event.subtitle}</h5>
                        <p className="text-zinc-400 text-sm mt-3 leading-relaxed">{event.description}</p>
                      </motion.div>
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
export default CareerTimeline;
