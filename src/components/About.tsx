import { motion } from 'motion/react';
import { ShieldCheck, Zap, Compass, Sparkles, TrendingUp, HelpCircle, Award } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Kemitraan Strategis Berkelanjutan',
      description: 'Kami tidak sekadar menciptakan strategi pasif lalu meninggalkan Anda. Kami aktif mendampingi bisnis Anda di setiap langkah, mulai dari perencanaan matang hingga eksekusi harian.',
      icon: <Compass className="w-6 h-6 text-[#f1c100]" />
    },
    {
      title: 'Keputusan Berbasis Big Data',
      description: 'Kami menolak spekulasi tanpa dasar dalam pemasaran. Setiap usulan kampanye dan penyesuaian strategi dirumuskan secara analitis menggunakan visualisasi Big Data terintegrasi.',
      icon: <Zap className="w-6 h-6 text-[#f1c100]" />
    },
    {
      title: 'Transparansi Kinerja Penuh',
      description: 'Kepercayaan Anda adalah kehormatan bagi kami. Kami menyajikan metrik performa iklan, ROAS, dan status kampanye secara terbuka tanpa ada data yang disembunyikan.',
      icon: <ShieldCheck className="w-6 h-6 text-[#f1c100]" />
    }
  ];

  return (
    <section id="about" className="py-28 bg-[#121414] relative border-t border-[#4e4632]/10 overflow-hidden pattern-bg">
      {/* Absolute Decorative Festive Elements */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 hidden lg:block pattern-bg border-l border-[#4e4632]/10 pointer-events-none"></div>

      {/* Drifting Festive Orbs (Professional, but festive/meriah) */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, 20, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute top-1/3 right-10 w-48 h-48 bg-[#f1c100]/5 rounded-full filter blur-[60px] pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, 30, 0],
          x: [0, -30, 0],
          scale: [1, 1.25, 1],
        }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-10 left-10 w-64 h-64 bg-[#ffe08b]/5 rounded-full filter blur-[80px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* About Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Text Details & Micro Stats */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#f1c100]"></span>
              <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-semibold">
                WHO WE ARE
              </span>
            </div>
            
            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] leading-tight">
              Pilihan Kreatif <span className="text-[#f1c100]">Terbaik</span> Untuk Pertumbuhan Brand Anda
            </h2>
            
            <div className="flex flex-col gap-5 text-sm md:text-base text-[#d2c5ab] font-light leading-relaxed">
              <p>
                Waasi Digital hadir sebagai jawaban atas tantangan era digital yang semakin dinamis bagi pemilik brand. Kami memahami betul bahwa strategi pemasaran yang hebat tidak akan menghasilkan apa pun tanpa adanya eksekusi yang sempurna dan konsisten.
              </p>
              <p>
                Oleh karena itu, kami memposisikan diri bukan sekadar sebagai agensi eksternal biasa, melainkan sebagai <strong>"Your Sales Machine"</strong>. Kami melebur ke dalam bisnis Anda untuk merancang e-commerce berkinerja tinggi, memantau laju Return on Ad Spend (ROAS), memproduksi aset konten media sosial yang estetik dan memikat, hingga menyusun strategi pertumbuhan terpadu.
              </p>
            </div>

            {/* Micro Stats inside About */}
            <div className="grid grid-cols-3 gap-6 border-y border-[#4e4632]/15 py-8 mt-4">
              <motion.div whileHover={{ scale: 1.05 }} className="cursor-default">
                <span className="font-headline text-3xl md:text-4xl font-bold text-[#f1c100] block">
                  300%
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#d2c5ab]/60 block mt-1">
                  Maksimum Sales Lift
                </span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="cursor-default">
                <span className="font-headline text-3xl md:text-4xl font-bold text-[#e2e2e2] block">
                  100%
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#d2c5ab]/60 block mt-1">
                  Bicultural Insight
                </span>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} className="cursor-default">
                <span className="font-headline text-3xl md:text-4xl font-bold text-[#e2e2e2] block">
                  4+
                </span>
                <span className="font-sans text-[10px] uppercase tracking-wider text-[#d2c5ab]/60 block mt-1">
                  Brand Premium Sukses
                </span>
              </motion.div>
            </div>
          </div>

          {/* Right Block: Dynamic Overlapping Portrait and Values Grid (Breakout Layout!) */}
          <div className="lg:col-span-6 flex flex-col gap-10">
            {/* Breakout / Pop-out Frame showing Director / Consultant */}
            <div className="relative w-full h-[260px] rounded-2xl bg-gradient-to-tr from-[#1e2020] to-[#121414] border border-[#4e4632]/20 p-3 overflow-visible shadow-2xl flex items-center">
              {/* Picture Frame */}
              <div className="w-1/2 h-full rounded-xl overflow-hidden border border-[#4e4632]/25 relative">
                <img 
                  src="/src/assets/images/marketing_director_1783048213991.jpg" 
                  alt="Senior Digital Consultant" 
                  className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
              </div>

              {/* Side Text inside Frame */}
              <div className="w-1/2 pl-6 pr-2 flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-wider text-[#f1c100] font-bold flex items-center gap-1.5">
                  <Award className="w-3 h-3" /> Senior Advisor
                </span>
                <h4 className="font-headline text-base font-bold text-[#e2e2e2] leading-snug">
                  Didampingi Konsultan Senior Regional
                </h4>
                <p className="font-sans text-xs text-[#d2c5ab]/70 font-light leading-relaxed">
                  Kami memastikan setiap keputusan iklan didesain langsung oleh konsultan bersertifikasi regional.
                </p>
              </div>

              {/* POPUP FRAME ELEMENT: Floating 3D Badge (Out of Frame!) */}
              <motion.div
                style={{ perspective: 400 }}
                animate={{ 
                  y: [0, -6, 0],
                  rotateY: [-5, 5, -5]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                whileHover={{ scale: 1.1, rotateY: 20 }}
                className="absolute -top-6 -right-4 z-20 bg-[#121414] border-2 border-[#f1c100] rounded-xl px-4 py-3 shadow-[0_15px_30px_rgba(0,0,0,0.6)] flex items-center gap-3"
              >
                <div className="w-10 h-10 bg-[#f1c100]/10 rounded-lg flex items-center justify-center text-[#f1c100] border border-[#f1c100]/20 shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-headline text-xs font-bold text-white block">TRUSTED AGENCY</span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-[#f1c100] font-bold">100% Sales Focused</span>
                </div>
              </motion.div>
            </div>

            {/* Principles (Values) Grid with 3D Mouse hover tilt simulation */}
            <div className="flex flex-col gap-5">
              <h3 className="font-headline text-xs font-bold uppercase tracking-widest text-[#f1c100] mb-1">
                KUALITAS INTEGRITAS KAMI
              </h3>
              <div className="flex flex-col gap-5">
                {values.map((val, index) => (
                  <motion.div
                    key={index}
                    style={{ perspective: 800, transformStyle: "preserve-3d" }}
                    whileHover={{ 
                      scale: 1.03, 
                      rotateX: 3, 
                      rotateY: -3,
                      z: 15,
                      boxShadow: "0px 12px 24px rgba(241, 193, 0, 0.05)"
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="p-5 rounded-lg bg-[#1e2020] border border-[#4e4632]/15 flex gap-4 hover:border-[#f1c100]/30 transition-all duration-300 group cursor-default"
                  >
                    <div className="p-3 bg-[#121414] border border-[#4e4632]/25 rounded self-start group-hover:border-[#f1c100]/45 group-hover:text-[#f1c100] transition-colors duration-300 text-[#ffe08b]">
                      {val.icon}
                    </div>
                    <div>
                      <h4 className="font-headline text-base font-semibold text-[#e2e2e2] group-hover:text-[#f1c100] transition-colors mb-1.5">
                        {val.title}
                      </h4>
                      <p className="font-sans text-xs md:text-sm text-[#d2c5ab]/80 font-light leading-relaxed">
                        {val.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
