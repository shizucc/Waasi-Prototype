import React from 'react';
import About from '../components/About';
import { motion } from 'motion/react';
import { Shield, Sparkles, BarChart3, Trophy } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="pt-24">
      {/* Intro visual banner */}
      <section className="bg-[#121414] py-12 border-b border-[#4e4632]/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center flex flex-col gap-3">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold">
            WHO WE ARE &amp; OUR CORE STANDARDS
          </span>
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] tracking-tight">
            Tentang Waasi Digital
          </h1>
          <p className="font-sans text-sm md:text-base text-[#d2c5ab] max-w-2xl mx-auto font-light leading-relaxed">
            Kami adalah mitra transformasi digital berkinerja tinggi yang berkantor di Bursa Efek Indonesia, SCBD Jakarta, mengombinasikan analisis data presisi dengan kreativitas tanpa batas.
          </p>
        </div>
      </section>

      {/* Render the core About ethos section */}
      <About />

      {/* Structured core values grid */}
      <section className="py-20 bg-[#121414] border-t border-[#4e4632]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-xl mx-auto mb-16 flex flex-col gap-3">
            <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-bold">
              Empat Pilar Utama
            </span>
            <h2 className="font-headline text-2xl md:text-3.5xl font-bold text-[#e2e2e2]">
              Standar Layanan Profesional Waasi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-[#1e2020] border border-[#4e4632]/10 rounded-lg flex flex-col gap-4">
              <div className="p-3 bg-[#121414] border border-[#4e4632]/20 rounded text-[#f1c100] self-start">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-headline text-base font-bold text-[#e2e2e2]">Kemitraan Terpercaya</h3>
              <p className="font-sans text-xs text-[#d2c5ab]/80 font-light leading-relaxed">
                Menjunjung tinggi kerahasiaan data perusahaan dan menghadirkan rasa aman mutlak bagi operasional bisnis online Anda.
              </p>
            </div>

            <div className="p-6 bg-[#1e2020] border border-[#4e4632]/10 rounded-lg flex flex-col gap-4">
              <div className="p-3 bg-[#121414] border border-[#4e4632]/20 rounded text-[#f1c100] self-start">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="font-headline text-base font-bold text-[#e2e2e2]">Analisis Big Data</h3>
              <p className="font-sans text-xs text-[#d2c5ab]/80 font-light leading-relaxed">
                Kami anti spekulasi tanpa dasar. Setiap keputusan dan optimasi iklan dirumuskan berdasarkan data audiens serta laju ROAS yang nyata.
              </p>
            </div>

            <div className="p-6 bg-[#1e2020] border border-[#4e4632]/10 rounded-lg flex flex-col gap-4">
              <div className="p-3 bg-[#121414] border border-[#4e4632]/20 rounded text-[#f1c100] self-start">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-headline text-base font-bold text-[#e2e2e2]">Kreativitas Estetis</h3>
              <p className="font-sans text-xs text-[#d2c5ab]/80 font-light leading-relaxed">
                Branding studio kami memproduksi visual dan copy media sosial yang berkarakter kuat guna membangun daya pikat yang tak terlupakan.
              </p>
            </div>

            <div className="p-6 bg-[#1e2020] border border-[#4e4632]/10 rounded-lg flex flex-col gap-4">
              <div className="p-3 bg-[#121414] border border-[#4e4632]/20 rounded text-[#f1c100] self-start">
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className="font-headline text-base font-bold text-[#e2e2e2]">Pertumbuhan Konkret</h3>
              <p className="font-sans text-xs text-[#d2c5ab]/80 font-light leading-relaxed">
                Berorientasi penuh pada hasil akhir (conversion-oriented), mengupayakan pelipatan omzet penjualan dan efisiensi biaya akuisisi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
