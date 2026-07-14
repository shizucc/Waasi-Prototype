import React from 'react';
import ContactForm from '../components/ContactForm';
import { useLocation } from 'react-router-dom';

export default function ContactView() {
  const location = useLocation();

  // Extract query parameters for pre-filling the service focus
  const queryParams = new URLSearchParams(location.search);
  const rawService = queryParams.get('service') || '';
  
  // Map custom queries to select values if applicable
  let mappedService = 'web-dev';
  if (rawService.toLowerCase().includes('social') || rawService.toLowerCase().includes('instagram') || rawService.toLowerCase().includes('content')) {
    mappedService = 'social-strategy';
  } else if (rawService.toLowerCase().includes('ads') || rawService.toLowerCase().includes('ppc') || rawService.toLowerCase().includes('marketing') || rawService.toLowerCase().includes('google')) {
    mappedService = 'digital-ads';
  } else if (rawService.toLowerCase().includes('localization') || rawService.toLowerCase().includes('branding') || rawService.toLowerCase().includes('design')) {
    mappedService = 'localization';
  } else if (rawService.toLowerCase().includes('web') || rawService.toLowerCase().includes('app') || rawService.toLowerCase().includes('commerce')) {
    mappedService = 'web-dev';
  } else if (rawService) {
    mappedService = rawService; // Fallback directly if custom strategy is requested
  }

  return (
    <div className="pt-24">
      {/* Intro visual banner */}
      <section className="bg-[#121414] py-12 border-b border-[#4e4632]/10 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pattern-bg pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center flex flex-col gap-3">
          <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold">
            Konsultasi Bisnis Eksklusif
          </span>
          <h1 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] tracking-tight">
            Rancang Peta Jalan Pertumbuhan Anda
          </h1>
          <p className="font-sans text-sm md:text-base text-[#d2c5ab] max-w-2xl mx-auto font-light leading-relaxed">
            Diskusikan hambatan digital Anda bersama konsultan strategis regional kami di SCBD, Jakarta. Isi formulir di bawah ini untuk mengamankan sesi konsultasi gratis selama 30 menit.
          </p>
        </div>
      </section>

      {/* Render Contact Form Section component */}
      <div className="bg-[#121414] py-8">
        <ContactForm prefilledService={mappedService} />
      </div>
    </div>
  );
}
