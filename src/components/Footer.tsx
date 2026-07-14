import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0c0f0f] w-full py-16 border-t border-[#4e4632]/10 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row justify-between items-center gap-10">
        
        {/* Brand Copyright */}
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <span className="font-headline text-2xl text-[#f1c100] font-bold tracking-tight">
            Waasi Digital
          </span>
          <p className="font-sans text-xs text-[#d2c5ab]/60 font-light">
            © 2025 Waasi Digital. Crafted for Global Excellence.
          </p>
        </div>

        {/* Footer Nav Links */}
        <div className="flex flex-col items-center md:items-end gap-6">
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            <a
              href="#"
              className="font-sans text-xs text-[#d2c5ab]/80 hover:text-[#f1c100] underline-offset-4 hover:underline transition-colors"
            >
              Kebijakan Privasi
            </a>
            <a
              href="#"
              className="font-sans text-xs text-[#d2c5ab]/80 hover:text-[#f1c100] underline-offset-4 hover:underline transition-colors"
            >
              Syarat &amp; Ketentuan
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              referrerPolicy="no-referrer"
              className="font-sans text-xs text-[#d2c5ab]/80 hover:text-[#f1c100] underline-offset-4 hover:underline transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              referrerPolicy="no-referrer"
              className="font-sans text-xs text-[#d2c5ab]/80 hover:text-[#f1c100] underline-offset-4 hover:underline transition-colors"
            >
              Instagram
            </a>
          </nav>

          {/* Back to top button */}
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1.5 text-xs text-[#d2c5ab]/60 hover:text-[#f1c100] transition-all group cursor-pointer"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
