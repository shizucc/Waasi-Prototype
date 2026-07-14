import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onOpenContact: () => void;
}

export default function Header({ onOpenContact }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 border-b border-[#4e4632]/10 transition-all duration-300 ease-in-out ${
          isScrolled
            ? 'bg-[#121414]/90 backdrop-blur-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center h-16">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 cursor-pointer group"
          >
            <motion.div
              style={{ perspective: 600, transformStyle: "preserve-3d" }}
              whileHover={{ 
                rotateY: 180,
                scale: 1.12,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="p-1 rounded-full bg-[#1e2020] border border-[#f1c100]/20 flex items-center justify-center shadow-[0_0_15px_rgba(241,193,0,0.25)]"
            >
              <img
                alt="Waasi Digital Logo"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaiMrYtxUQbXO9YbAJVHrj7dBytJ8O9jjFEYYHDTV_BqJb1GlGXjoyxAZSvzkzkpAjmpzlxunSTVV1Gpg3SvKihkOsNhcccANv6jIb_gQY4oLfZSEM2Ifh9V32F-GvQjZY92B0TlJzCxAQl7gpq_ja9zzOrk1C6X_CXXAxrdJ1uhTsdbb154DYKIAJvGHQec2bBGmGW0CNbPwBJrI3Dy9Odn3SKeGyRzSvj_z1GuhBybc8aYRr7ubLLpruVhKzJF37Ew"
                className="h-9 w-auto object-contain drop-shadow-[0_0_15px_rgba(241,193,0,0.3)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-headline text-lg font-extrabold tracking-wide text-[#e2e2e2] group-hover:text-[#f1c100] transition-colors duration-300">
                Waasi <span className="text-[#f1c100]">Digital</span>
              </span>
              <span className="font-sans text-[8px] uppercase tracking-[0.25em] text-[#d2c5ab]/60 font-semibold">
                SALES MACHINE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `font-sans text-sm tracking-wide transition-colors duration-200 relative group py-2 ${
                    isActive ? 'text-[#f1c100] font-medium' : 'text-[#e2e2e2] hover:text-[#f1c100]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    <span className={`absolute bottom-0 left-0 h-0.5 bg-[#f1c100] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => navigate('/contact')}
              className="flex items-center justify-center gap-2 bg-[#f1c100] text-[#1b1b1c] px-6 py-2.5 rounded text-xs font-semibold uppercase tracking-wider hover:bg-[#ffe08b] active:scale-95 transition-all duration-200"
            >
              Get Started
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-[#f1c100] hover:bg-[#333535]/20 p-2 rounded transition-colors duration-200"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 z-[100] backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#121414] shadow-2xl z-[110] flex flex-col p-8 border-l border-[#4e4632]/20"
            >
              <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-3">
                  <motion.div
                    style={{ perspective: 400 }}
                    whileHover={{ rotateY: 180 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="p-1 rounded-full bg-[#121414] border border-[#f1c100]/20 flex items-center justify-center shadow-[0_0_10px_rgba(241,193,0,0.2)]"
                  >
                    <img
                      alt="Waasi Digital Logo"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaiMrYtxUQbXO9YbAJVHrj7dBytJ8O9jjFEYYHDTV_BqJb1GlGXjoyxAZSvzkzkpAjmpzlxunSTVV1Gpg3SvKihkOsNhcccANv6jIb_gQY4oLfZSEM2Ifh9V32F-GvQjZY92B0TlJzCxAQl7gpq_ja9zzOrk1C6X_CXXAxrdJ1uhTsdbb154DYKIAJvGHQec2bBGmGW0CNbPwBJrI3Dy9Odn3SKeGyRzSvj_z1GuhBybc8aYRr7ubLLpruVhKzJF37Ew"
                      className="h-7 w-auto object-contain drop-shadow-[0_0_15px_rgba(241,193,0,0.3)]"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                  <div className="flex flex-col">
                    <span className="font-headline text-base text-[#e2e2e2] font-extrabold tracking-tight">
                      Waasi <span className="text-[#f1c100]">Menu</span>
                    </span>
                    <span className="font-sans text-[8px] uppercase tracking-wider text-[#d2c5ab]/50 font-bold">
                      Digital Hub
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-[#d2c5ab] hover:text-[#f1c100] p-2 rounded-full hover:bg-[#333535]/30 transition-all duration-200"
                  aria-label="Close Menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation list */}
              <nav className="flex flex-col gap-4">
                {navItems.map((item, index) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between font-sans text-lg text-[#d2c5ab] hover:text-[#f1c100] hover:bg-[#1e2020] rounded-lg px-4 py-3.5 transition-all duration-200"
                  >
                    <motion.span
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      {item.name}
                    </motion.span>
                    <span className="material-symbols-outlined text-xs text-[#f1c100]/60">
                      arrow_forward_ios
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="mt-auto pt-8 border-t border-[#1a1c1c]">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    navigate('/contact');
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#f1c100] text-[#1b1b1c] px-6 py-4 rounded font-semibold uppercase tracking-wider hover:bg-[#ffe08b] active:scale-95 transition-all duration-200"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
