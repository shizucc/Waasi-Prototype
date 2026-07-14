import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'motion/react';
import { ArrowRight, Star, TrendingUp, ShieldCheck, UserCheck, BarChart3, Settings2, Sparkles, Building2, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HomeView() {
  const navigate = useNavigate();

  const stats = [
    {
      percentage: '87%',
      title: 'Kesulitan Identifikasi Tantangan',
      desc: 'Pemilik usaha di seluruh dunia kesulitan dalam mengidentifikasi dan memahami tantangan bisnis yang mereka hadapi di dunia digital.',
      source: 'Hootsuite Survey'
    },
    {
      percentage: '62%',
      title: 'Miskomunikasi dengan Agensi',
      desc: 'Pemilik brand merasa kesulitan menyampaikan tujuan dan harapan mereka kepada agensi digital eksternal.',
      source: 'World Federation of Advertisers'
    },
    {
      percentage: '52%',
      title: 'Bingung Memantau Kinerja',
      desc: 'Pemilik bisnis bingung mengelola dan memantau aktivitas operasional harian agensi atau mitra mereka.',
      source: 'AgencyAnalytics & Vendasta'
    },
    {
      percentage: '56%',
      title: 'Kesulitan Analisis Data',
      desc: 'Owner brand kesulitan dalam melakukan analisis data terstruktur untuk pengambilan keputusan strategis.',
      source: 'Gartner & Semrush'
    }
  ];

  const features = [
    {
      title: 'PERSONAL CONSULTANT',
      subtitle: 'Bimbingan Eksklusif untuk Owner Bisnis',
      quote: '“Share Your Pressure with Us please”',
      desc: 'Kami paham betul tekanan luar biasa yang Anda alami sebagai pemilik bisnis. Oleh karena itu, kami berkomitmen untuk hadir mendampingi Anda secara personal, memberikan dukungan taktis, evaluasi agensi eksternal, dan transfer pengetahuan mendalam yang Anda butuhkan.',
      icon: <UserCheck className="w-6 h-6 text-[#f1c100]" />
    },
    {
      title: 'BIG DATA DASHBOARD',
      subtitle: 'Menggunakan BIG DATA untuk Strategi dan Evaluasi',
      desc: 'Di era modern, data adalah kemudi bisnis. Kami berprinsip bahwa setiap langkah pemasaran dan evaluasi kinerja harus berlandaskan Big Data yang konkret. Kami menolak spekulasi tanpa dasar. Melalui dashboard Big Data kustom kami, Anda dapat memantau laju ROAS dan konversi dengan akurat.',
      icon: <BarChart3 className="w-6 h-6 text-[#f1c100]" />
    },
    {
      title: 'WE ARE THE EXECUTOR',
      subtitle: 'Eksekutor yang Andal untuk Bisnis Anda',
      desc: 'Untuk membuat bisnis berkembang pesat, strategi cerdas harus diimbangi oleh eksekusi yang sempurna. Jika Anda belum memiliki tim pemasaran internal, kami akan membangun tim eksklusif terdedikasi tinggi yang terlatih khusus untuk menangani dan mempercepat target pertumbuhan bisnis Anda.',
      icon: <Settings2 className="w-6 h-6 text-[#f1c100]" />
    }
  ];

  const partners = [
    { name: 'Rockmaker Denim', logo: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=120&h=60' },
    { name: 'L\'Occitane', logo: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=80&w=120&h=60' },
    { name: 'Infinix', logo: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=120&h=60' },
    { name: 'Prolog Kopi', logo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=120&h=60' }
  ];

  return (
    <div>
      {/* Immersive Hero Component */}
      <Hero
        onExploreServices={() => navigate('/services')}
        onViewCaseStudies={() => navigate('/portfolio')}
      />

      {/* SECTION 1: WHO ARE WE? */}
      <section className="py-24 bg-[#121414] relative overflow-hidden border-t border-[#4e4632]/10">
        <div className="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Core Message */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <span className="w-8 h-[1px] bg-[#f1c100]"></span>
                <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-semibold">
                  WHO ARE WE?
                </span>
              </div>
              
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] leading-tight">
                WE ARE <span className="text-[#f1c100]">YOUR SALES MACHINE</span>
              </h2>
              
              <p className="font-sans text-sm md:text-base text-[#d2c5ab] font-light leading-relaxed">
                Waasi Studio adalah studio kreatif yang hadir untuk membantu bisnis dan brand Anda tumbuh secara maksimal. Kami tidak hanya menciptakan strategi, tetapi juga mendampingi Anda dari perencanaan hingga eksekusi. Mulai dari optimasi media sosial, pengelolaan marketplace, hingga branding yang memikat, kami siap menjadi mitra terbaik Anda dalam setiap langkah perjalanan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button
                  onClick={() => navigate('/services')}
                  className="px-6 py-3.5 bg-transparent border border-[#f1c100]/40 text-[#f1c100] text-xs font-semibold uppercase tracking-wider rounded hover:border-[#f1c100] hover:bg-[#f1c100]/5 transition-all text-center flex items-center justify-center gap-2"
                >
                  Lihat Detail Capability <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Visual Callout Box */}
            <div className="lg:col-span-5 p-8 rounded-lg bg-[#1e2020] border border-[#4e4632]/15 flex flex-col gap-4 relative">
              <div className="absolute top-4 right-4 text-[#f1c100]/25">
                <Sparkles className="w-12 h-12" />
              </div>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold">
                Akselerasi Pertumbuhan
              </span>
              <h3 className="font-headline text-xl font-bold text-[#e2e2e2]">
                Waasi is here to Accelerate Sales like a Machine.
              </h3>
              <p className="font-sans text-xs text-[#d2c5ab]/80 font-light leading-relaxed">
                Kami meruntuhkan batas agensi tradisional dengan menjadi mitra operasional harian yang aktif mengawal dan mengevaluasi laju konversi penjualan Anda.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: TANTANGAN ERA DIGITAL (BENTO STATS) */}
      <section className="py-24 bg-[#1b1c1c] border-t border-[#4e4632]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3 mb-16">
            <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-bold">
              Kondisi Pasar Digital Saat Ini
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-[#e2e2e2]">
              Apakah Anda Tengah Mengalami Kendala Ini?
            </h2>
            <p className="font-sans text-sm text-[#d2c5ab] max-w-xl mx-auto font-light leading-relaxed">
              Fakta riset menunjukkan sebagian besar pemilik usaha dan brand owner berjuang sendirian menghadapi kebisingan taktik di dunia digital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                whileHover={{ 
                  scale: 1.04, 
                  rotateX: 4, 
                  rotateY: -4,
                  z: 10,
                  boxShadow: "0 15px 30px rgba(0,0,0,0.3)" 
                }}
                className="p-6 bg-[#121414] border border-[#4e4632]/10 rounded-lg flex flex-col justify-between hover:border-[#f1c100]/30 transition-all duration-300 group cursor-default"
              >
                <div>
                  <span className="font-headline text-4xl md:text-5xl font-extrabold text-[#f1c100] block mb-4 group-hover:scale-105 transition-transform duration-300 origin-left">
                    {item.percentage}
                  </span>
                  <h3 className="font-headline text-base font-bold text-[#e2e2e2] mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#d2c5ab]/80 font-light leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
                <span className="font-sans text-[9px] uppercase tracking-wider text-[#d2c5ab]/40 block border-t border-[#4e4632]/10 pt-3">
                  {item.source}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="font-headline text-[#ffe08b] text-sm font-medium">
              Jangan khawatir, KAMU gak sendirian kok! Waasi Digital hadir mendampingi di setiap langkah.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 3: LET US BE YOUR SALES MACHINE SOLUTION */}
      <section className="py-24 bg-[#121414] border-t border-[#4e4632]/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          
          <div className="max-w-3xl mx-auto text-center flex flex-col gap-3 mb-16">
            <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-bold">
              Layanan & Solusi Utama
            </span>
            <h2 className="font-headline text-2xl md:text-4xl font-bold text-[#e2e2e2]">
              Let Us Be Your <span className="text-[#f1c100]">Sales Machine Solution</span>
            </h2>
            <p className="font-sans text-sm text-[#d2c5ab] max-w-xl mx-auto font-light leading-relaxed">
              Tiga pilar solusi fundamental yang meluruskan ketidakpastian digital Anda menjadi mesin pencetak penjualan yang solid.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {features.map((feat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                whileHover={{ 
                  scale: 1.03, 
                  rotateX: 3.5, 
                  rotateY: -3.5,
                  z: 15,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)" 
                }}
                className="p-8 rounded-lg bg-[#1e2020] border border-[#4e4632]/15 flex flex-col gap-5 hover:border-[#f1c100]/30 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded bg-[#f1c100]/10 border border-[#f1c100]/20 flex items-center justify-center text-[#f1c100] self-start shadow-[0_0_15px_rgba(241,193,0,0.1)]">
                  {feat.icon}
                </div>
                <div>
                  <h3 className="font-headline text-lg font-bold text-[#e2e2e2] leading-tight">
                    {feat.title}
                  </h3>
                  <span className="font-sans text-[10px] text-[#f1c100] font-medium tracking-wider block mt-1">
                    {feat.subtitle}
                  </span>
                  {feat.quote && (
                    <span className="font-headline text-xs italic text-[#d2c5ab]/60 block mt-2">
                      {feat.quote}
                    </span>
                  )}
                </div>
                <p className="font-sans text-xs md:text-sm text-[#d2c5ab]/80 font-light leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: PARTNERS */}
      <section className="py-16 bg-[#1b1c1c] border-t border-[#4e4632]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#d2c5ab]/50 block mb-8 font-bold">
            TRUSTED BY PROFESSIONAL BRANDS (OUR PARTNERS)
          </span>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-75">
            <span className="font-headline text-xl md:text-2xl font-bold text-[#e2e2e2] tracking-wider uppercase hover:text-[#f1c100] transition-colors cursor-default">
              ROCKMAKER.
            </span>
            <span className="font-headline text-xl md:text-2xl font-bold text-[#e2e2e2] tracking-wider uppercase hover:text-[#f1c100] transition-colors cursor-default">
              PROLOG KOPI
            </span>
            <span className="font-headline text-xl md:text-2xl font-bold text-[#e2e2e2] tracking-wider uppercase hover:text-[#f1c100] transition-colors cursor-default">
              INFINIX
            </span>
            <span className="font-headline text-xl md:text-2xl font-bold text-[#e2e2e2] tracking-wider uppercase hover:text-[#f1c100] transition-colors cursor-default">
              L'OCCITANE
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 5: FINAL CTA TO START */}
      <section className="py-20 bg-[#121414] border-t border-[#4e4632]/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center relative z-10 flex flex-col gap-6">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold">
            SUPERCHARGE YOUR SALES SUCCESS
          </span>
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] tracking-tight leading-tight">
            Accelerate Your Growth With Waasi Digital
          </h2>
          <p className="font-sans text-sm md:text-base text-[#d2c5ab] font-light leading-relaxed max-w-xl mx-auto">
            Diskusikan hambatan digital Anda bersama regional tech director kami secara eksklusif. Jadwalkan sesi konsultasi penemuan 30 menit gratis sekarang.
          </p>
          <div className="pt-4 flex justify-center">
            <button
              onClick={() => navigate('/contact')}
              className="flex items-center gap-2.5 bg-[#f1c100] text-[#1b1b1c] px-8 py-4 rounded font-bold uppercase tracking-wider hover:bg-[#ffe08b] active:scale-95 transition-all duration-200"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
