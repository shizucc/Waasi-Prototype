import React from 'react';
import Services from '../components/Services';
import { useNavigate } from 'react-router-dom';

export default function ServicesView() {
  const navigate = useNavigate();

  return (
    <div className="pt-24">
      {/* Intro visual banner */}
      <section className="bg-[#121414] py-12 border-b border-[#4e4632]/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center flex flex-col gap-3">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold">
            HIGH-PERFORMANCE EXECUTION
          </span>
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] tracking-tight">
            Kapabilitas Utama Kami
          </h1>
          <p className="font-sans text-sm md:text-base text-[#d2c5ab] max-w-2xl mx-auto font-light leading-relaxed">
            Setiap strategi pemasaran, optimasi kampanye, dan arsitektur web dirancang secara detail oleh tim ahli yang berkomitmen mendorong efisiensi biaya dan konversi keuntungan maksimal.
          </p>
        </div>
      </section>

      {/* Render Services Grid component */}
      <Services onSelectService={(serviceTitle) => navigate(`/contact?service=${encodeURIComponent(serviceTitle)}`)} />
    </div>
  );
}
