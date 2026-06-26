import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, Eye, X, ArrowLeft, ArrowRight } from 'lucide-react';

interface Certificate {
  id?: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  image: string;
}

const DEFAULT_CERTS: Certificate[] = [
  {
    title: "AWS Solutions Architect Associate",
    issuer: "Amazon Web Services",
    date: "2025-10",
    credentialUrl: "https://aws.amazon.com",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Generative AI Developer Certification",
    issuer: "Google Cloud",
    date: "2026-02",
    credentialUrl: "https://cloud.google.com",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Full Stack Advanced Architectures",
    issuer: "Meta / Coursera",
    date: "2024-07",
    credentialUrl: "https://coursera.org",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
  }
];

export const CertificatesArchive: React.FC = () => {
  const [certs, setCerts] = useState<Certificate[]>(DEFAULT_CERTS);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  
  // Touch swipe states
  const [touchStart, setTouchStart] = useState<number | null>(null);

  // Fetch updated certificates from API if online
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL || ''}/api/certificates`)
      .then(res => {
        if (res.ok) return res.json();
        throw new Error();
      })
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setCerts(data);
        }
      })
      .catch(() => {});
  }, []);

  // Keyboard navigation inside modal preview
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeIdx === null) return;
      if (e.key === 'ArrowRight') {
        setActiveIdx((prev) => (prev! + 1) % certs.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIdx((prev) => (prev! - 1 + certs.length) % certs.length);
      } else if (e.key === 'Escape') {
        setActiveIdx(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIdx, certs.length]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((prev) => (prev! + 1) % certs.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIdx !== null) {
      setActiveIdx((prev) => (prev! - 1 + certs.length) % certs.length);
    }
  };

  // Touch Swipe handlers
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null || activeIdx === null) return;
    const currentTouch = e.targetTouches[0].clientX;
    const diff = touchStart - currentTouch;

    // Minimum distance for swipe recognition
    if (diff > 50) {
      // Swipe Left -> Next
      setActiveIdx((prev) => (prev! + 1) % certs.length);
      setTouchStart(null);
    } else if (diff < -50) {
      // Swipe Right -> Prev
      setActiveIdx((prev) => (prev! - 1 + certs.length) % certs.length);
      setTouchStart(null);
    }
  };

  return (
    <section id="certificates" className="py-24 px-6 border-b border-white/5 bg-black relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Title */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-1.5 h-8 bg-cyan-accent" />
          <div>
            <h2 className="text-sm font-mono text-cyan-accent uppercase tracking-widest">
              CREDENTIAL ARCHIVE
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mt-1 uppercase tracking-tight">
              CERTIFICATION GALLERY
            </h3>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, index) => (
            <div
              key={index}
              onClick={() => setActiveIdx(index)}
              className="glass-card p-6 cursor-pointer flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                {/* Visual Image container */}
                <div className="w-full h-44 rounded-xl overflow-hidden bg-zinc-950 border border-white/5 mb-6 relative">
                  <img
                    src={cert.image || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"}
                    alt={cert.title}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  {/* Eye Icon Hover reveal overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Eye className="w-8 h-8 text-cyan-accent" />
                  </div>
                </div>

                <div className="font-mono text-[9px] text-cyan-accent tracking-widest uppercase mb-1.5 flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  <span>{cert.issuer}</span>
                </div>

                <h4 className="text-lg font-bold text-white uppercase group-hover:text-cyan-accent transition duration-300">
                  {cert.title}
                </h4>
              </div>

              <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-secondary">
                <span>DATE: {cert.date}</span>
                <span className="text-zinc-500 font-semibold group-hover:text-white transition duration-300">
                  VIEW FULL
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal slider overlay */}
        <AnimatePresence>
          {activeIdx !== null && (
            <div
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/95 backdrop-blur-md"
              onClick={() => setActiveIdx(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveIdx(null)}
                className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 text-white rounded-full transition cursor-pointer z-55"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Slider Left Arrow */}
              <button
                onClick={handlePrev}
                className="absolute left-6 p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition cursor-pointer hidden md:block"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>

              {/* Central Lightbox Image display */}
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-3xl px-4 relative flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-[#0B0B0B] border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-4 w-full">
                  <div className="w-full max-h-[60vh] overflow-hidden rounded-xl bg-black flex justify-center mb-6">
                    <img
                      src={certs[activeIdx].image || "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"}
                      alt={certs[activeIdx].title}
                      className="max-w-full max-h-[50vh] object-contain"
                    />
                  </div>
                  <div className="px-2 font-mono">
                    <span className="text-[10px] text-cyan-accent uppercase tracking-widest">{certs[activeIdx].issuer}</span>
                    <h4 className="text-xl font-bold text-white uppercase mt-1">{certs[activeIdx].title}</h4>
                    <div className="flex justify-between items-center text-xs text-secondary mt-6 pt-4 border-t border-white/5">
                      <span>VALID DATE: {certs[activeIdx].date}</span>
                      {certs[activeIdx].credentialUrl && (
                        <a
                          href={certs[activeIdx].credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-accent hover:underline flex items-center gap-1"
                        >
                          Verify Credential
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Slider Right Arrow */}
              <button
                onClick={handleNext}
                className="absolute right-6 p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition cursor-pointer hidden md:block"
              >
                <ArrowRight className="w-6 h-6" />
              </button>

              {/* Navigation Indicators inside footer */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 font-mono text-xs text-zinc-500">
                <span>{activeIdx + 1} / {certs.length} • USE ARROWS TO NAVIGATE • SWIPE SUPPORTED</span>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
export default CertificatesArchive;
