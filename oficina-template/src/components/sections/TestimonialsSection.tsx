'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { SectionTitle } from '../ui/SectionTitle';
import { AnimateOnScroll } from '../ui/AnimateOnScroll';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = siteConfig.depoimentos;

  useEffect(() => {
    const interval = setInterval(() => setCurrentIndex((prev) => (prev + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="depoimentos" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-950" />
      <div className="absolute top-20 left-10 text-primary-500/10"><Quote size={200} /></div>

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle subtitle="Depoimentos" title="O Que Nossos Clientes Dizem" description="A satisfação dos nossos clientes é nossa maior conquista." className="mb-16" />

        <div className="max-w-4xl mx-auto">
          <AnimateOnScroll direction="none">
            <div className="relative bg-dark-900/50 backdrop-blur-sm border border-dark-800 rounded-2xl p-8 md:p-12 overflow-hidden">
              <div className="absolute top-6 right-6 text-primary-500/20"><Quote size={60} /></div>
              <AnimatePresence mode="wait">
                <motion.div key={currentIndex} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }} className="relative z-10">
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonials[currentIndex].estrelas)].map((_, i) => <Star key={i} size={24} className="text-yellow-500 fill-yellow-500" />)}
                  </div>
                  <blockquote className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8">&ldquo;{testimonials[currentIndex].texto}&rdquo;</blockquote>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-heading font-bold text-xl">{testimonials[currentIndex].nome.charAt(0)}</div>
                    <div>
                      <p className="font-heading font-bold text-white text-lg">{testimonials[currentIndex].nome}</p>
                      <p className="text-dark-400 text-sm">Cliente Verificado</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <motion.button onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)} className="w-12 h-12 rounded-full bg-dark-800 border border-dark-700 flex items-center justify-center text-white hover:bg-dark-700" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><ChevronLeft size={24} /></motion.button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => <button key={i} onClick={() => setCurrentIndex(i)} className={`h-2 rounded-full transition-all ${i === currentIndex ? 'w-8 bg-primary-500' : 'w-2 bg-dark-600'}`} />)}
              </div>
              <motion.button onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)} className="w-12 h-12 rounded-full bg-dark-800 border border-dark-700 flex items-center justify-center text-white hover:bg-dark-700" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}><ChevronRight size={24} /></motion.button>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
