'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown, Phone, Wrench, Shield, Clock } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Button } from '../ui/Button';
import { GearAnimation } from '../ui/GearAnimation';

export function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const whatsappLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMensagem)}`;

  const features = [
    { icon: Wrench, text: 'Equipe Especializada' },
    { icon: Shield, text: 'Garantia de Serviço' },
    { icon: Clock, text: 'Atendimento Rápido' },
  ];

  return (
    <section id="inicio" ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-950">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-950 to-black" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/80 to-transparent" />
      </motion.div>

      <div className="absolute top-20 left-10 opacity-20 pointer-events-none hidden lg:block"><GearAnimation size={150} speed={15} /></div>
      <div className="absolute bottom-20 right-10 opacity-20 pointer-events-none hidden lg:block"><GearAnimation size={120} speed={12} reverse /></div>
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      <motion.div style={{ opacity }} className="relative z-10 container mx-auto px-4 pt-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 bg-primary-500/10 border border-primary-500/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            <span className="text-primary-400 text-sm font-medium uppercase tracking-wider">{siteConfig.diferenciais[0].numero} {siteConfig.diferenciais[0].texto}</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white mb-6 leading-[0.95]">
            <span className="block">NOME DA</span>
            <span className="block text-gradient">OFICINA</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-xl md:text-2xl text-dark-300 mb-8 max-w-2xl mx-auto">
            {siteConfig.slogan}. {siteConfig.descricao}
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex flex-wrap justify-center gap-6 mb-10">
            {features.map((f, i) => <div key={i} className="flex items-center gap-2 text-dark-300"><f.icon size={20} className="text-primary-500" /><span>{f.text}</span></div>)}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={whatsappLink} size="lg" icon={<Phone size={20} />} iconPosition="left" className="glow">Agendar Serviço</Button>
            <Button href="#servicos" variant="outline" size="lg">Ver Serviços</Button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }} className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-16 border-t border-dark-800">
            {siteConfig.diferenciais.map((item, i) => (
              <div key={i} className="text-center">
                <span className="block font-heading font-bold text-4xl md:text-5xl text-gradient mb-2">{item.numero}</span>
                <span className="text-dark-400 text-sm uppercase tracking-wider">{item.texto}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.a href="#servicos" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-dark-400 hover:text-primary-500 transition-colors">
        <span className="text-xs uppercase tracking-wider">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}><ChevronDown size={24} /></motion.div>
      </motion.a>
    </section>
  );
}
