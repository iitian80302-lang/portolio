import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Cpu, BookOpen, Target, Heart, Briefcase } from 'lucide-react';

interface IntelligenceCard {
  id: string;
  icon: React.ComponentType<any>;
  title: string;
  shortDesc: string;
  fullDesc: string;
  details: string[];
}

const PROFILE_DATA: IntelligenceCard[] = [
  {
    id: 'mission',
    icon: Cpu,
    title: 'MISSION',
    shortDesc: 'Engineering the next generation of intelligent digital ecosystems.',
    fullDesc: 'My core focus is at the intersection of robust backend systems, intuitive frontends, and AI agent automation. I aim to build systems that automate mental load, simplify data operations, and deliver premium client interfaces.',
    details: ['Focus: NextJS, LLM APIs, LangChain, n8n', 'Standard: Clean architecture, SEO perfection', 'Aim: 100% automated routines for routine processes']
  },
  {
    id: 'experience',
    icon: Briefcase,
    title: 'EXPERIENCE',
    shortDesc: '3+ years of full-stack design and API automation architectures.',
    fullDesc: 'Worked on enterprise products, SaaS frameworks, and AI workflows. Expert in connecting services, refactoring performance code, and designing dashboard architectures.',
    details: ['Senior Developer - AI Solutions (2025-Present)', 'Full Stack Developer - Freelance & Agency (2023-2025)', 'Backend Architect Intern - StackTech (2022-2023)']
  },
  {
    id: 'education',
    icon: BookOpen,
    title: 'EDUCATION',
    shortDesc: 'Computer Science and AI cognitive models.',
    fullDesc: 'Formal training in algorithmic logic, database schemas, API networks, and prompt engineering logic blocks.',
    details: ['B.Tech Computer Science & Engineering', 'Generative AI Developer Certifications (Google Cloud)', 'Advanced System Architecture (Coursera / AWS)']
  },
  {
    id: 'goals',
    icon: Target,
    title: 'GOALS',
    shortDesc: 'Empowering software with decentralized AI capabilities.',
    fullDesc: 'Looking forward to building local-first applications embedded with lightweight neural structures that protect user privacy while enhancing productivity.',
    details: ['Mastering WebGPU integrations', 'Contributing to open-source LLM runtimes', 'Developing local-first offline agents']
  },
  {
    id: 'interests',
    icon: Heart,
    title: 'INTERESTS',
    shortDesc: 'Synthesizers, complex system nodes, and UI architecture.',
    fullDesc: 'Outside of compiling software, I spend my time exploring sound designs, testing new automation templates, reading about cognitive science, and practicing photography.',
    details: ['Generative visual designs', 'Modular synthesizers and ambient audio', 'Human-Computer Interaction theory']
  }
];

export const AIProfile: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="about" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-1.5 h-8 bg-cyan-accent" />
          <div>
            <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
              PROFILE DIAGNOSTICS
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
              AI INTEL CORE
            </h3>
          </div>
        </div>

        {/* Bento/Grid Layout for Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROFILE_DATA.map((card) => {
            const Icon = card.icon;
            const isExpanded = expandedId === card.id;

            return (
              <motion.div
                key={card.id}
                layout
                className={`glass-card p-6 flex flex-col justify-between cursor-pointer group select-none ${
                  isExpanded ? 'md:col-span-2 lg:col-span-2 border-cyan-accent/30' : ''
                }`}
                onClick={() => toggleExpand(card.id)}
              >
                <div>
                  {/* Card Header */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:border-cyan-accent/40 group-hover:bg-cyan-accent/5 transition duration-300">
                      <Icon className="w-6 h-6 text-white group-hover:text-cyan-accent transition duration-300" />
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-secondary transition-transform duration-300 ${
                        isExpanded ? 'transform rotate-180 text-cyan-accent' : ''
                      }`}
                    />
                  </div>

                  {/* Title & Description */}
                  <motion.h4 layout="position" className="text-xl font-bold tracking-tight text-white uppercase">
                    {card.title}
                  </motion.h4>
                  <motion.p layout="position" className="text-secondary text-sm mt-3 leading-relaxed">
                    {card.shortDesc}
                  </motion.p>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-zinc-300 text-sm mt-4 border-t border-white/10 pt-4 leading-relaxed">
                          {card.fullDesc}
                        </p>
                        
                        {/* Technical Bullet points */}
                        <ul className="mt-4 space-y-2">
                          {card.details.map((detail, index) => (
                            <li key={index} className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-secondary">
                  <span>MODULE: INTEL_CORE_0{PROFILE_DATA.indexOf(card) + 1}</span>
                  <span className="text-cyan-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-widest">
                    {isExpanded ? 'Collapse' : 'Expand Core'}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
export default AIProfile;
