import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { projectRepository } from '../repositories/projectRepository';
import { Award, MapPin, Calendar, TrendingUp, ArrowUpRight, ExternalLink } from 'lucide-react';

interface PortfolioProps {
  onSelectProject: (projectName: string) => void;
}

export default function Portfolio({ onSelectProject }: PortfolioProps) {
  const [filter, setFilter] = useState<string>('all');

  const filteredProjects = projectRepository.getProjectsByCategory(filter);

  const filters = [
    { value: 'all', label: 'Semua Proyek' },
    { value: 'web-dev', label: 'Platform & Web' },
    { value: 'social-strategy', label: 'Kreatif & Sosial' },
    { value: 'digital-ads', label: 'Optimasi Iklan' },
    { value: 'localization', label: 'Lokalisasi & UX' }
  ];

  return (
    <section id="portfolio" className="py-24 bg-[#1a1c1c] relative border-t border-[#4e4632]/10">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-[#f1c100]/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#f1c100]"></span>
              <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-semibold">
                Portofolio Sukses (Case Studies)
              </span>
            </div>
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2]">
              Karya Kreatif &amp; <span className="text-[#f1c100]">Performa</span> Riil
            </h2>
            <p className="font-sans text-base text-[#d2c5ab] font-light">
              Jelajahi bagaimana kami mengawinkan arsitektur digital kelas premium dengan strategi eksekusi tertarget guna melahirkan dampak bisnis yang nyata.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-2.5 bg-[#121414] p-1.5 rounded-lg border border-[#4e4632]/10 self-start md:self-end">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  filter === f.value
                    ? 'bg-[#f1c100] text-[#1b1b1c]'
                    : 'text-[#d2c5ab] hover:text-[#f1c100] hover:bg-[#1e2020]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                whileHover={{ 
                  scale: 1.02, 
                  rotateX: 2, 
                  rotateY: -2,
                  z: 10,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
                }}
                className="group rounded-lg bg-[#1e2020] border border-[#4e4632]/20 overflow-hidden relative flex flex-col hover:border-[#f1c100]/40 transition-all duration-300"
              >
                {/* Visual Thumbnail */}
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e2020] via-transparent to-transparent z-10"></div>
                  <img
                    alt={project.title}
                    src={project.image}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Category Chip */}
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-[#121414]/80 backdrop-blur border border-[#4e4632]/40 rounded text-[10px] font-bold uppercase tracking-widest text-[#f1c100]">
                    {project.category.replace('-', ' ')}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-8 flex flex-col flex-1 gap-6 relative">
                  {/* Client & Region */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-[#d2c5ab]/60">
                    <span className="flex items-center gap-1.5 font-sans font-medium text-[#f1c100]">
                      <Award className="w-3.5 h-3.5" /> {project.client}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4e4632]/50"></span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> {project.region}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4e4632]/50"></span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" /> {project.year}
                    </span>
                  </div>

                  {/* Title & Copy */}
                  <div>
                    <h3 className="font-headline text-xl md:text-2xl font-bold text-[#e2e2e2] group-hover:text-[#f1c100] transition-colors mb-3 flex items-center justify-between">
                      {project.title}
                      <ArrowUpRight className="w-5 h-5 text-[#d2c5ab]/50 group-hover:text-[#f1c100] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </h3>
                    <p className="font-sans text-sm md:text-base text-[#d2c5ab]/80 font-light leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Highlight Metric Block */}
                  <div className="mt-auto pt-6 border-t border-[#4e4632]/10 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded bg-[#121414] border border-[#4e4632]/25">
                        <TrendingUp className="w-4 h-4 text-[#f1c100]" />
                      </div>
                      <div>
                        <span className="font-headline text-lg md:text-xl font-bold text-[#f1c100] block line-height-none">
                          {project.metric}
                        </span>
                        <span className="font-sans text-[10px] uppercase tracking-wider text-[#d2c5ab]/60 block mt-0.5">
                          {project.metricLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="p-2.5 rounded bg-[#121414] border border-[#4e4632]/25 hover:border-[#f1c100]/50 hover:text-[#f1c100] text-[#d2c5ab] transition-all"
                          title="Buka Link Proyek"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      <button
                        onClick={() => onSelectProject(project.title)}
                        className="px-4 py-2 border border-[#4e4632]/30 text-xs font-semibold uppercase tracking-wider text-[#e2e2e2] rounded hover:border-[#f1c100] hover:text-[#f1c100] transition-colors cursor-pointer"
                      >
                        Lihat Studi Kasus
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
