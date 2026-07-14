import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Calendar, ArrowRight, ShieldAlert, CheckCircle, Clock } from 'lucide-react';
import { contactService } from '../services/contactService';

interface ContactFormProps {
  prefilledService?: string;
  onClose?: () => void;
  isModal?: boolean;
}

export default function ContactForm({ prefilledService = '', onClose, isModal = false }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    market: 'id',
    service: prefilledService || 'web-dev',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [error, setError] = useState('');

  const markets = [
    { value: 'id', label: 'Indonesia (Domestik)' },
    { value: 'sea', label: 'Asia Tenggara (SEA)' },
    { value: 'global', label: 'Internasional / Lainnya' }
  ];

  const services = [
    { value: 'web-dev', label: 'Web & E-Commerce Development' },
    { value: 'social-strategy', label: 'Social Media Management & Creative Content' },
    { value: 'digital-ads', label: 'Digital Ads & PPC Campaign' },
    { value: 'localization', label: 'Branding & UI/UX Design' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    contactService.registerInquiry(formData)
      .then((submission) => {
        setTicketId(submission.id);
        setIsSubmitting(false);
        setIsSubmitted(true);
      })
      .catch((err) => {
        setIsSubmitting(false);
        setError(err.message || 'Terjadi kesalahan tidak terduga.');
      });
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setError('');
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      market: 'id',
      service: 'web-dev',
      message: ''
    });
  };

  const formContent = (
    <div className="flex flex-col gap-8">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
                Nama Kontak *
              </label>
              <input
                type="text"
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Contoh: Faisal Budiman"
                className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] focus:ring-1 focus:ring-[#f1c100] text-sm text-[#e2e2e2] placeholder-[#d2c5ab]/30 outline-none transition-colors"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
                Email Perusahaan *
              </label>
              <input
                type="email"
                id="email"
                required
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Contoh: faisal@nama-perusahaan.co.id"
                className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] focus:ring-1 focus:ring-[#f1c100] text-sm text-[#e2e2e2] placeholder-[#d2c5ab]/30 outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Company */}
            <div className="flex flex-col gap-2">
              <label htmlFor="company" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
                Nama Perusahaan / Brand *
              </label>
              <input
                type="text"
                id="company"
                required
                value={formData.company}
                onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                placeholder="Contoh: PT Sukses Mandiri Kreatif"
                className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] focus:ring-1 focus:ring-[#f1c100] text-sm text-[#e2e2e2] placeholder-[#d2c5ab]/30 outline-none transition-colors"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
                Nomor WhatsApp aktif
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="Contoh: +62 812 3456 7890"
                className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] focus:ring-1 focus:ring-[#f1c100] text-sm text-[#e2e2e2] placeholder-[#d2c5ab]/30 outline-none transition-colors"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Target Market */}
            <div className="flex flex-col gap-2">
              <label htmlFor="market" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
                Prioritas Pasar Target
              </label>
              <select
                id="market"
                value={formData.market}
                onChange={(e) => setFormData(prev => ({ ...prev, market: e.target.value }))}
                className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] text-sm text-[#e2e2e2] outline-none transition-colors cursor-pointer"
              >
                {markets.map(m => (
                  <option key={m.value} value={m.value} className="bg-[#1e2020] text-[#e2e2e2]">
                    {m.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Service */}
            <div className="flex flex-col gap-2">
              <label htmlFor="service" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
                Fokus Kemitraan (Service Focus)
              </label>
              <select
                id="service"
                value={formData.service}
                onChange={(e) => setFormData(prev => ({ ...prev, service: e.target.value }))}
                className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] text-sm text-[#e2e2e2] outline-none transition-colors cursor-pointer"
              >
                {services.map(s => (
                  <option key={s.value} value={s.value} className="bg-[#1e2020] text-[#e2e2e2]">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="font-sans text-xs uppercase tracking-wider text-[#d2c5ab] font-semibold">
              Detail Sasaran dan Hambatan Bisnis Anda *
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Ceritakan kendala e-commerce, media sosial, atau konversi iklan Anda..."
              className="p-3.5 rounded bg-[#121414] border border-[#4e4632]/20 focus:border-[#f1c100] focus:ring-1 focus:ring-[#f1c100] text-sm text-[#e2e2e2] placeholder-[#d2c5ab]/30 outline-none resize-none transition-colors"
            ></textarea>
          </div>

          {/* Secure disclaimer */}
          <div className="flex items-start gap-2.5 bg-[#4e4632]/10 p-3 rounded border border-[#4e4632]/10">
            <ShieldAlert className="w-4 h-4 text-[#ffe08b] shrink-0 mt-0.5" />
            <p className="font-sans text-[11px] text-[#d2c5ab]/80 leading-normal">
              Waasi Digital melindungi seluruh informasi perusahaan Anda secara aman dan tertutup sesuai standar NDA profesional.
            </p>
          </div>

          {/* Error Message Display */}
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-xs font-sans flex items-start gap-2 animate-pulse">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 bg-[#f1c100] text-[#1b1b1c] py-4 rounded font-bold uppercase tracking-wider hover:bg-[#ffe08b] active:scale-95 disabled:opacity-50 transition-all duration-200 shadow-[0_0_15px_rgba(241,193,0,0.15)] cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-[#1b1b1c] border-t-transparent rounded-full animate-spin"></div>
                Mengirim Permintaan...
              </>
            ) : (
              <>
                Kirim Permintaan Konsultasi
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* Success Screen */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 flex flex-col items-center gap-6"
        >
          <div className="w-16 h-16 bg-[#f1c100]/10 border border-[#f1c100] text-[#f1c100] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(241,193,0,0.15)]">
            <CheckCircle className="w-8 h-8" />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-2xl font-bold text-[#e2e2e2]">Konsultasi Berhasil Terdaftar</h3>
            <span className="font-sans text-xs text-[#f1c100] font-bold uppercase tracking-widest block mb-4">
              Terima Kasih • Data Anda Telah Diterima
            </span>
            <p className="font-sans text-sm text-[#d2c5ab] max-w-md mx-auto leading-relaxed font-light">
              Kami telah merangkum kendala Anda dengan ID Tiket: <span className="font-semibold text-white">{ticketId}</span>. Konsultan ahli kami akan meninjau target Anda dan menghubungi dalam kurun waktu 4 jam kerja.
            </p>
          </div>

          <div className="w-full border-t border-[#4e4632]/10 pt-6 mt-4 flex flex-col gap-4 text-left max-w-md mx-auto bg-[#121414]/50 p-5 rounded border border-[#4e4632]/10">
            <h4 className="font-headline text-xs font-bold uppercase tracking-wider text-[#ffe08b]">Langkah Selanjutnya:</h4>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[#f1c100] shrink-0 mt-0.5" />
              <span className="font-sans text-xs text-[#d2c5ab] leading-normal font-light">
                <strong className="text-white block font-medium">Sesi Konsultasi Eksklusif:</strong>
                Link undangan sinkronisasi kalender Google Meet (30 Menit) akan dikirim langsung ke alamat email Anda <strong className="text-white">{formData.email}</strong>.
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm mt-4 justify-center">
            <button
              onClick={handleReset}
              className="px-6 py-3 border border-[#4e4632]/25 text-xs font-semibold uppercase tracking-wider text-[#d2c5ab] rounded hover:border-[#f1c100] hover:text-[#f1c100] transition-colors cursor-pointer"
            >
              Kirim Konsultasi Lainnya
            </button>
            {isModal && onClose && (
              <button
                onClick={onClose}
                className="px-6 py-3 bg-[#f1c100] text-[#1b1b1c] text-xs font-semibold uppercase tracking-wider rounded hover:bg-[#ffe08b] transition-colors cursor-pointer"
              >
                Tutup Portal
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );

  if (isModal) {
    return formContent;
  }

  return (
    <section id="contact" className="py-24 bg-[#1e2020] relative border-t border-[#4e4632]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Block */}
          <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-28">
            <div className="flex items-center gap-2">
              <span className="w-8 h-[1px] bg-[#f1c100]"></span>
              <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-semibold">
                Kemitraan Eksklusif
              </span>
            </div>

            <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] leading-tight">
              Akselerasikan Penjualan <span className="text-[#f1c100]">Sekarang</span>
            </h2>

            <p className="font-sans text-base text-[#d2c5ab] font-light leading-relaxed">
              Punya target ekspansi brand atau optimasi platform e-commerce yang ingin diselesaikan secara taktis? Diskusikan parameter pertumbuhan bisnis Anda dan kami akan buatkan cetak biru perencanaannya.
            </p>

            <div className="flex flex-col gap-6 pt-4">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-[#121414] border border-[#4e4632]/20 text-[#f1c100]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-wider text-[#d2c5ab]/60 block">Email Konsultan</span>
                  <span className="font-headline text-sm font-semibold text-[#e2e2e2] block mt-0.5">hello@waasidigital.com</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-[#121414] border border-[#4e4632]/20 text-[#f1c100]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-wider text-[#d2c5ab]/60 block">Alamat SCBD Hub</span>
                  <span className="font-headline text-sm font-semibold text-[#e2e2e2] block mt-0.5">Bursa Efek Indonesia, SCBD Jakarta</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Block */}
          <div className="lg:col-span-7 bg-[#121414]/65 border border-[#4e4632]/15 p-8 md:p-10 rounded-lg shadow-xl relative">
            <div className="absolute right-0 top-0 w-24 h-24 opacity-5 pattern-bg pointer-events-none"></div>
            {formContent}
          </div>
        </div>
      </div>
    </section>
  );
}
