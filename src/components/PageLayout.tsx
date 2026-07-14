import React from 'react';
import { motion } from 'motion/react';
import Header from './Header';
import Footer from './Footer';

interface PageLayoutProps {
  children: React.ReactNode;
  onOpenContact: (service?: string) => void;
}

export default function PageLayout({ children, onOpenContact }: PageLayoutProps) {
  return (
    <div className="bg-[#121414] text-[#e2e2e2] font-sans antialiased relative min-h-screen flex flex-col justify-between">
      {/* Subtle Pattern Background Overlay */}
      <div className="fixed inset-0 pointer-events-none pattern-bg z-0 opacity-40"></div>

      {/* Shared Header */}
      <Header onOpenContact={() => onOpenContact()} />

      {/* Main Page Container with transition */}
      <motion.main
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="relative z-10 flex-grow"
      >
        {children}
      </motion.main>

      {/* Shared Footer */}
      <Footer />
    </div>
  );
}
