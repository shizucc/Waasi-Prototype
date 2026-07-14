import { motion } from 'motion/react';
import { Sparkles, ArrowRight, BookOpen, TrendingUp, Users, ShieldCheck, Play } from 'lucide-react';

interface HeroProps {
  onExploreServices: () => void;
  onViewCaseStudies: () => void;
}

export default function Hero({ onExploreServices, onViewCaseStudies }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden px-4 md:px-16 pt-28 pb-16 bg-[#121414] pattern-bg"
    >
      {/* Decorative Fretwork / Line Accent */}
      <div className="absolute left-16 top-0 bottom-0 w-px bg-[#4e4632]/20 hidden lg:block"></div>

      {/* Background Glowing Orbs (Festive/Meriah but Professional) */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.08, 0.15, 0.08],
          x: [0, 20, 0],
          y: [0, -30, 0]
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f1c100] rounded-full filter blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.05, 0.12, 0.05],
          x: [0, -40, 0],
          y: [0, 40, 0]
        }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#ffe08b] rounded-full filter blur-[150px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Text Block */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <span className="material-symbols-outlined text-[#f1c100] text-sm animate-pulse">
              stars
            </span>
            <span className="font-sans text-xs md:text-sm font-semibold text-[#f1c100] uppercase tracking-[0.2em]">
              YOUR ULTIMATE GROWTH ENGINE
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-[#e2e2e2] leading-[1.1] tracking-tight"
          >
            We Are Your <br className="hidden md:inline" />
            <span className="text-[#f1c100] relative inline-block">
              Sales Machine
              <span className="absolute bottom-1 left-0 w-full h-[6px] bg-[#f1c100]/20 -skew-x-12"></span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base md:text-xl text-[#d2c5ab] max-w-2xl leading-relaxed font-light"
          >
            Melejitkan omzet bisnis &amp; brand Anda secara tertarget melalui optimasi media sosial, manajemen e-commerce, iklan digital, dan eksekusi tim agensi elit yang transparan berbasis data.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={onExploreServices}
              className="group flex items-center justify-center gap-3 bg-[#f1c100] text-[#1b1b1c] px-8 py-4 rounded font-semibold uppercase tracking-wider hover:bg-[#ffe08b] transition-all duration-200 text-center shadow-[0_0_20px_rgba(241,193,0,0.25)] active:scale-95 cursor-pointer"
            >
              Explore Our Services
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <button
              onClick={onViewCaseStudies}
              className="group flex items-center justify-center gap-3 bg-transparent border border-[#f1c100] text-[#f1c100] px-8 py-4 rounded font-semibold uppercase tracking-wider hover:bg-[#f1c100]/10 transition-all duration-200 text-center active:scale-95 cursor-pointer"
            >
              View Case Studies
              <BookOpen className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Social Proof metrics */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-6 mt-6 border-t border-[#4e4632]/10 pt-6"
          >
            <div className="flex -space-x-3">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80" alt="Consultant 1" className="w-9 h-9 rounded-full border-2 border-[#121414] object-cover" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80" alt="Consultant 2" className="w-9 h-9 rounded-full border-2 border-[#121414] object-cover" />
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=80&h=80" alt="Consultant 3" className="w-9 h-9 rounded-full border-2 border-[#121414] object-cover" />
            </div>
            <div className="text-xs text-[#d2c5ab]/80 font-sans">
              <span className="font-bold text-[#f1c100]">SCBD Jakarta Elite Team</span> mendampingi bisnis Anda secara langsung.
            </div>
          </motion.div>
        </div>

        {/* Right Graphic Column: Advanced 3D Popup Breakout Design */}
        <div className="lg:col-span-6 relative hidden lg:flex justify-center items-center h-[520px]">
          {/* Main 3D Container Box with Perspective */}
          <motion.div
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, ease: 'easeOut' }}
            className="relative w-full max-w-[440px] aspect-square rounded-2xl border border-[#4e4632]/25 bg-[#1e2020]/45 p-4 backdrop-blur-md shadow-2xl flex items-center justify-center group"
          >
            {/* Ambient Spinning Orbit Line (Behind elements) */}
            <div className="absolute inset-0 border border-dashed border-[#f1c100]/15 rounded-full animate-[spin_35s_linear_infinite] pointer-events-none"></div>

            {/* Main Picture Frame (Real People!) */}
            <motion.div
              whileHover={{ rotateY: -8, rotateX: 6, z: 10 }}
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              className="relative w-full h-full rounded-xl overflow-hidden border border-[#4e4632]/20 shadow-lg group-hover:shadow-[#f1c100]/5 group-hover:border-[#f1c100]/30 transition-all duration-300"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                alt="Waasi Digital Consultants Team"
                src="/src/assets/images/digital_consultant_team_1783048037478.jpg"
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"></div>

              {/* Bottom text overlay on the team photo */}
              <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-0.5">
                <span className="font-sans text-[10px] text-[#f1c100] uppercase tracking-widest font-bold">
                  Bursa Efek Indonesia, SCBD
                </span>
                <h3 className="font-headline text-lg font-bold text-white tracking-tight">
                  Our Professional Executors
                </h3>
              </div>
            </motion.div>

            {/* ==================== POPUP ELEMENT 1: 3D Sales Growth Launcher (Out of Frame!) ==================== */}
            <motion.div
              style={{ perspective: 800, transformStyle: "preserve-3d" }}
              animate={{ 
                y: [0, -10, 0],
                rotateZ: [0, 2, 0]
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 5, 
                ease: 'easeInOut' 
              }}
              whileHover={{ 
                scale: 1.15,
                rotateY: 25,
                z: 60,
                boxShadow: "0 25px 50px -12px rgba(241, 193, 0, 0.45)"
              }}
              className="absolute -top-14 -right-10 w-44 h-44 z-20 rounded-xl overflow-hidden border-2 border-[#f1c100] bg-[#121414] p-1.5 shadow-[0_20px_40px_rgba(0,0,0,0.6)] cursor-grab active:cursor-grabbing group/popup3d"
            >
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-gradient-to-br from-[#1e2020] to-[#121414]">
                <img 
                  src="/src/assets/images/3d_sales_growth_1783048054843.jpg" 
                  alt="3D sales rocket product render"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover/popup3d:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-black/70 py-1 px-2 flex justify-between items-center border-t border-[#4e4632]/25">
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#ffe08b] font-bold">
                    3D SALES ROCKET
                  </span>
                  <Sparkles className="w-3 h-3 text-[#f1c100] animate-spin" />
                </div>
              </div>
            </motion.div>

            {/* ==================== POPUP ELEMENT 2: Live ROAS Dashboard Indicator (Out of Frame!) ==================== */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
              whileHover={{ scale: 1.08, z: 40 }}
              className="absolute -bottom-10 -left-12 z-30 bg-[#121414]/95 border-2 border-[#4e4632]/30 rounded-lg p-4 shadow-[0_20px_35px_rgba(0,0,0,0.5)] max-w-[210px] flex flex-col gap-2.5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-[#4e4632]/15 pb-2">
                <span className="font-sans text-[9px] uppercase tracking-wider text-[#d2c5ab]/60 font-semibold">
                  LIVE CONVERSION INDEX
                </span>
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping"></span>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-headline text-2xl font-bold text-[#f1c100] block tracking-tight">
                    +340%
                  </span>
                  <span className="font-sans text-[9px] text-[#d2c5ab]/60 block">
                    Sales Growth Lift
                  </span>
                </div>
                <div className="bg-[#f1c100]/10 px-2 py-1 rounded border border-[#f1c100]/20 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-[#f1c100]" />
                  <span className="font-sans text-[9px] font-bold text-[#f1c100]">5.8x ROAS</span>
                </div>
              </div>
            </motion.div>

            {/* ==================== POPUP ELEMENT 3: Active SCBD Consultant Badge (Out of Frame!) ==================== */}
            <motion.div
              whileHover={{ scale: 1.05, z: 30 }}
              className="absolute -top-8 -left-8 z-20 bg-[#121414] border border-[#f1c100]/45 rounded-full px-4 py-2 flex items-center gap-2.5 shadow-xl"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f1c100]"></span>
              </span>
              <span className="font-sans text-[9px] uppercase tracking-widest text-[#e2e2e2] font-extrabold flex items-center gap-1">
                <Users className="w-3 h-3 text-[#f1c100]" /> ACTIVE CONSULTANT SCBD
              </span>
            </motion.div>

            {/* Little decorative elements (particles/orbs) */}
            <div className="absolute bottom-6 right-6 w-3 h-3 bg-[#f1c100] rounded-full filter blur-[1px] shadow-[0_0_10px_rgba(241,193,0,0.8)] animate-pulse"></div>
            <div className="absolute top-8 right-24 w-1.5 h-1.5 bg-[#ffe08b] rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
