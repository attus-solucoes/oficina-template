'use client';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Target } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { SectionTitle } from '../ui/SectionTitle';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

const highlights = [
  { icon: Award, text: 'Profissionais Certificados' },
  { icon: Users, text: 'Atendimento Personalizado' },
  { icon: Target, text: 'Precisão nos Diagnósticos' },
  { icon: CheckCircle2, text: 'Garantia de Qualidade' },
];

export function AboutSection() {
  return (
    <section id="sobre" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimateOnScroll direction="left" className="relative">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary-500/20 to-primary-600/10 rounded-2xl transform rotate-3" />
              <div className="relative rounded-2xl overflow-hidden border border-dark-700">
                <div className="aspect-[4/3] bg-dark-800 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 bg-dark-700 rounded-xl mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl">📸</span>
                    </div>
                    <p className="text-dark-400 font-medium">IMAGEM DA OFICINA</p>
                    <p className="text-dark-500 text-sm mt-1">Substitua por foto real</p>
                  </div>
                </div>
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="absolute -bottom-6 -right-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-4 shadow-xl">
                <span className="block font-heading font-bold text-3xl text-white">{siteConfig.diferenciais[0].numero}</span>
                <span className="block text-white/80 text-sm uppercase tracking-wider">{siteConfig.diferenciais[0].texto}</span>
              </motion.div>
            </div>
          </AnimateOnScroll>

          <div>
            <AnimateOnScroll direction="right">
              <SectionTitle subtitle={siteConfig.sobre.subtitulo} title={siteConfig.sobre.titulo} align="left" className="mb-8" />
            </AnimateOnScroll>
            <div className="space-y-4 mb-8">
              {siteConfig.sobre.paragrafos.map((p, i) => (
                <AnimateOnScroll key={i} direction="right" delay={0.1 * (i + 1)}>
                  <p className="text-dark-300 leading-relaxed text-lg">{p}</p>
                </AnimateOnScroll>
              ))}
            </div>
            <AnimateOnScroll direction="up" delay={0.3}>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {highlights.map((item, i) => (
                  <motion.div key={i} className="flex items-center gap-3 p-4 bg-dark-800/50 rounded-xl border border-dark-700 hover:border-primary-500/30 transition-colors" whileHover={{ x: 5 }}>
                    <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0"><item.icon size={20} className="text-primary-500" /></div>
                    <span className="text-white font-medium text-sm">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
