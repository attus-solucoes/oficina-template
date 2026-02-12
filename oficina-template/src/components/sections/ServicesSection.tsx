'use client';
import { motion } from 'framer-motion';
import { Wrench, Gauge, Zap, Thermometer, Disc, Car, type LucideIcon } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { SectionTitle } from '../ui/SectionTitle';
import { StaggerContainer, StaggerItem } from '../ui/AnimateOnScroll';
import { GearAnimation } from '../ui/GearAnimation';

const iconMap: Record<string, LucideIcon> = { Engine: Car, Car: Car, Gauge: Gauge, Zap: Zap, Thermometer: Thermometer, Disc: Disc, Wrench: Wrench };

export function ServicesSection() {
  return (
    <section id="servicos" className="relative py-24 md:py-32 bg-dark-950 overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      <div className="absolute top-20 right-0 opacity-10 pointer-events-none"><GearAnimation size={200} speed={20} /></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle subtitle="Nossos Serviços" title="Soluções Completas para Seu Veículo" description="Oferecemos uma gama completa de serviços automotivos com qualidade, transparência e garantia." className="mb-16" />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteConfig.servicos.map((servico, index) => {
            const IconComponent = iconMap[servico.icone] || Wrench;
            return (
              <StaggerItem key={index}>
                <motion.div className="group relative bg-dark-900/50 backdrop-blur-sm border border-dark-800 rounded-2xl p-8 hover:border-primary-500/50 transition-all duration-500 overflow-hidden" whileHover={{ y: -5 }}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/0 to-primary-500/0 group-hover:from-primary-500/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-600/10 rounded-xl flex items-center justify-center">
                      <IconComponent size={32} className="text-primary-500 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  <h3 className="relative font-heading font-bold text-xl text-white mb-3 group-hover:text-primary-400 transition-colors">{servico.titulo}</h3>
                  <p className="relative text-dark-400 leading-relaxed">{servico.descricao}</p>
                  <span className="absolute bottom-4 right-4 font-heading font-bold text-6xl text-dark-800/50 group-hover:text-primary-500/10 transition-colors">{String(index + 1).padStart(2, '0')}</span>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
