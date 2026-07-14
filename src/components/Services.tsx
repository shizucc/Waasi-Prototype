import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Code, 
  Share2, 
  Megaphone, 
  HelpCircle, 
  TrendingUp, 
  ShoppingCart,
  CheckCircle2, 
  ChevronDown, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { serviceRepository } from '../repositories/serviceRepository';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const servicesList = serviceRepository.getAllServices();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'code':
        return <Code className="w-6 h-6 text-[#f1c100]" />;
      case 'share':
        return <Share2 className="w-6 h-6 text-[#f1c100]" />;
      case 'campaign':
        return <Megaphone className="w-6 h-6 text-[#f1c100]" />;
      case 'shopping_cart':
        return <ShoppingCart className="w-6 h-6 text-[#f1c100]" />;
      case 'trending_up':
        return <TrendingUp className="w-6 h-6 text-[#f1c100]" />;
      default:
        return <HelpCircle className="w-6 h-6 text-[#f1c100]" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-[#1a1c1c] relative border-t border-[#4e4632]/10">
      {/* Background Orbs */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#f1c100]/5 rounded-full filter blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <div className="flex justify-center items-center gap-2">
            <span className="w-8 h-[1px] bg-[#f1c100]"></span>
            <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100] font-semibold">
              OUR DETAILED CAPABILITY
            </span>
            <span className="w-8 h-[1px] bg-[#f1c100]"></span>
          </div>
          <h2 className="font-headline text-3xl md:text-5xl font-bold text-[#e2e2e2] leading-tight">
            Layanan Kreatif &amp; Strategi Pertumbuhan <span className="text-[#f1c100]">Terbaik</span>
          </h2>
          <p className="font-sans text-base text-[#d2c5ab] font-light">
            Kami menghadirkan strategi taktis pemasaran digital, optimasi performa iklan, pengelolaan e-commerce, hingga dukungan tim teknis ahli guna melejitkan omzet bisnis Anda secara eksklusif.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesList.map((service, index) => {
            const isExpanded = activeId === service.id;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setActiveId(isExpanded ? null : service.id)}
                style={{ perspective: 1000, transformStyle: "preserve-3d" }}
                whileHover={{ 
                  scale: 1.025, 
                  rotateX: 3.5, 
                  rotateY: -3.5,
                  z: 10,
                  boxShadow: "0 20px 45px rgba(0,0,0,0.45)"
                }}
                className={`cursor-pointer rounded-lg bg-[#1e2020] p-8 border transition-all duration-300 relative overflow-hidden group ${
                  isExpanded 
                    ? 'border-[#f1c100] shadow-[0_0_35px_rgba(241,193,0,0.15)]' 
                    : 'border-[#4e4632]/20 hover:border-[#f1c100]/50'
                }`}
              >
                {/* Visual Accent */}
                <div className="absolute right-0 top-0 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pattern-bg pointer-events-none"></div>

                <div className="flex flex-col gap-6">
                  {/* Card Header */}
                  <div className="flex justify-between items-center">
                    <div className="p-4 rounded bg-[#121414] border border-[#4e4632]/20 group-hover:border-[#f1c100]/30 transition-colors">
                      {getIcon(service.icon)}
                    </div>
                    {service.price && (
                      <span className="px-3.5 py-1.5 bg-[#f1c100]/10 border border-[#f1c100]/25 rounded text-[#f1c100] font-headline text-xs font-bold uppercase tracking-wider">
                        {service.price} <span className="text-[10px] text-[#d2c5ab] font-normal font-sans lowercase">{service.pricePeriod}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Short Description */}
                  <div>
                    <h3 className="font-headline text-xl md:text-2xl font-bold text-[#e2e2e2] group-hover:text-[#f1c100] transition-colors mb-3">
                      {service.title}
                    </h3>
                    <p className="font-sans text-sm md:text-base text-[#d2c5ab] font-light leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Collapsible Features & Long Description */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden animate-height"
                      >
                        <div className="pt-6 border-t border-[#4e4632]/10 flex flex-col gap-6">
                          
                          {service.approach && (
                            <div className="p-4 rounded bg-[#121414] border border-[#4e4632]/10">
                              <span className="font-sans text-[10px] uppercase tracking-widest text-[#f1c100] font-bold block mb-1">
                                Pendekatan Kami (Our Approach)
                              </span>
                              <p className="font-sans text-xs text-[#d2c5ab] leading-relaxed font-light">
                                {service.approach}
                              </p>
                            </div>
                          )}

                          <p className="font-sans text-xs md:text-sm text-[#d2c5ab]/90 font-light leading-relaxed">
                            {service.longDescription}
                          </p>

                          <div>
                            <span className="font-sans text-xs uppercase tracking-wider text-[#f1c100] font-semibold block mb-3">
                              Topik &amp; Cakupan Layanan (Service Scopes):
                            </span>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {service.features.map((feat) => (
                                <li key={feat} className="flex items-start gap-2.5">
                                  <CheckCircle2 className="w-4 h-4 text-[#f1c100] shrink-0 mt-0.5" />
                                  <span className="font-sans text-xs md:text-sm text-[#e2e2e2]">
                                    {feat}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="pt-4 flex justify-between items-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectService(service.title);
                              }}
                              className="flex items-center gap-2 bg-[#f1c100] text-[#1b1b1c] px-5 py-3 rounded font-bold text-xs uppercase tracking-wider hover:bg-[#ffe08b] group/btn transition-colors"
                            >
                              Request Subscription
                              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {!isExpanded && (
                    <span className="font-sans text-xs uppercase tracking-widest text-[#f1c100]/60 group-hover:text-[#f1c100] font-semibold transition-colors mt-2 flex items-center gap-1.5">
                      Lihat Detail Layanan <ChevronDown className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
