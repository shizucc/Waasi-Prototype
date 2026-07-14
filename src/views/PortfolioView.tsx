import React, { useState } from 'react';
import Portfolio from '../components/Portfolio';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { projectRepository } from '../repositories/projectRepository';

export default function PortfolioView() {
  const navigate = useNavigate();
  const [activeCaseStudy, setActiveCaseStudy] = useState<any | null>(null);

  const handleOpenCaseStudy = (projectTitle: string) => {
    const found = projectRepository.getProjectByTitle(projectTitle);
    if (found) {
      setActiveCaseStudy(found);
    }
  };

  return (
    <div className="pt-24">
      {/* Intro visual banner */}
      <section className="bg-[#121414] py-12 border-b border-[#4e4632]/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center flex flex-col gap-3">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold">
            STUDI KASUS NYATA
          </span>
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] tracking-tight">
            Bukti Nyata Keberhasilan Digital
          </h1>
          <p className="font-sans text-sm md:text-base text-[#d2c5ab] max-w-2xl mx-auto font-light leading-relaxed">
            Kami tidak berbicara teori kosong. Portofolio kami mendokumentasikan pelipatan penjualan online, kesuksesan optimasi iklan, dan lonjakan interaksi komunitas yang riil untuk brand premium di Indonesia.
          </p>
        </div>
      </section>

      {/* Render core Portfolio grid component */}
      <Portfolio onSelectProject={handleOpenCaseStudy} />

      {/* Case Study Detail Modal inside View */}
      <AnimatePresence>
        {activeCaseStudy && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCaseStudy(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-3xl bg-[#1e2020] border border-[#4e4632]/25 rounded-lg shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Banner Image */}
              <div className="relative h-60 md:h-72 w-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e2020] to-black/30 z-10"></div>
                <img
                  alt={activeCaseStudy.title}
                  src={activeCaseStudy.image}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveCaseStudy(null)}
                  className="absolute top-4 right-4 z-20 text-white bg-black/60 hover:bg-[#f1c100] hover:text-[#1b1b1c] p-2 rounded-full transition-all cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="absolute bottom-4 left-6 z-20 px-3 py-1 bg-[#f1c100] text-[#1b1b1c] text-[10px] font-bold uppercase tracking-widest rounded">
                  {activeCaseStudy.category.replace('-', ' ')}
                </span>
              </div>

              {/* Case Details */}
              <div className="p-8 flex flex-col gap-8">
                <div>
                  <span className="font-sans text-[11px] uppercase tracking-widest text-[#d2c5ab]/60">
                    {activeCaseStudy.client} • {activeCaseStudy.region}
                  </span>
                  <h3 className="font-headline text-2xl md:text-3.5xl font-bold text-[#e2e2e2] mt-1">
                    {activeCaseStudy.title}
                  </h3>
                </div>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <span className="font-headline text-xs font-bold uppercase tracking-wider text-[#ffe08b]">
                      Tantangan Utama (The Challenge):
                    </span>
                    <p className="font-sans text-sm text-[#d2c5ab] font-light leading-relaxed">
                      {activeCaseStudy.challenge}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="font-headline text-xs font-bold uppercase tracking-wider text-[#f1c100]">
                      Solusi WAASI Digital:
                    </span>
                    <p className="font-sans text-sm text-[#d2c5ab] font-light leading-relaxed">
                      {activeCaseStudy.solution}
                    </p>
                  </div>
                </div>

                {/* Core Impact block */}
                <div className="bg-[#121414] border border-[#4e4632]/20 p-6 rounded-lg flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex-1 flex flex-col gap-1.5 text-center md:text-left">
                    <span className="font-headline text-xs font-bold uppercase tracking-wider text-[#f1c100] flex items-center justify-center md:justify-start gap-1.5">
                      <Star className="w-3.5 h-3.5 fill-[#f1c100] text-[#f1c100]" /> Dampak Riil yang Terverifikasi:
                    </span>
                    <p className="font-sans text-sm text-[#e2e2e2] font-light leading-normal">
                      {activeCaseStudy.impact}
                    </p>
                  </div>
                  <div className="shrink-0 p-5 bg-[#1e2020] border border-[#4e4632]/10 rounded-md text-center w-full md:w-auto">
                    <span className="font-headline text-2xl font-bold text-[#f1c100] block">{activeCaseStudy.metric}</span>
                    <span className="font-sans text-[9px] uppercase tracking-widest text-[#d2c5ab]/60 block mt-0.5">{activeCaseStudy.metricLabel}</span>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t border-[#4e4632]/10">
                  <button
                    onClick={() => setActiveCaseStudy(null)}
                    className="px-6 py-3 border border-[#4e4632]/20 text-xs font-semibold uppercase tracking-wider text-[#d2c5ab] rounded hover:border-[#f1c100] hover:text-[#f1c100] transition-colors text-center cursor-pointer"
                  >
                    Tutup Detail
                  </button>
                  <button
                    onClick={() => {
                      setActiveCaseStudy(null);
                      navigate(`/contact?service=${encodeURIComponent('Diskusi Studi Kasus: ' + activeCaseStudy.title)}`);
                    }}
                    className="px-6 py-3 bg-[#f1c100] text-[#1b1b1c] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#ffe08b] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Konsultasikan Kebutuhan Serupa <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
