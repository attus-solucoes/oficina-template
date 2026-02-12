'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { SectionTitle } from '../ui/SectionTitle';
import { StaggerContainer, StaggerItem } from '../ui/AnimateOnScroll';

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const images = siteConfig.imagens.galeria;

  return (
    <section id="galeria" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-950 to-dark-900" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle subtitle="Galeria" title="Nosso Espaço e Trabalho" description="Conheça nossa estrutura e veja a qualidade do nosso trabalho." className="mb-16" />

        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((_, index) => (
            <StaggerItem key={index}>
              <motion.div className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer bg-dark-800" onClick={() => setSelectedImage(index)} whileHover={{ scale: 1.02 }}>
                <div className="absolute inset-0 bg-gradient-to-br from-dark-700 to-dark-800 flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-4xl mb-2 block">📷</span>
                    <span className="text-dark-500 text-sm">Imagem {index + 1}</span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 bg-primary-500 rounded-full flex items-center justify-center shadow-lg"><ZoomIn size={24} className="text-white" /></div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-dark-950/95 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 w-12 h-12 bg-dark-800/80 rounded-full flex items-center justify-center text-white hover:bg-dark-700"><X size={24} /></button>
            <button onClick={(e) => { e.stopPropagation(); setSelectedImage((selectedImage - 1 + images.length) % images.length); }} className="absolute left-4 w-12 h-12 bg-dark-800/80 rounded-full flex items-center justify-center text-white hover:bg-dark-700"><ChevronLeft size={24} /></button>
            <button onClick={(e) => { e.stopPropagation(); setSelectedImage((selectedImage + 1) % images.length); }} className="absolute right-4 w-12 h-12 bg-dark-800/80 rounded-full flex items-center justify-center text-white hover:bg-dark-700"><ChevronRight size={24} /></button>
            <motion.div key={selectedImage} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="relative max-w-5xl w-full aspect-video bg-dark-800 rounded-2xl overflow-hidden flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <div className="text-center">
                <span className="text-6xl mb-4 block">📷</span>
                <span className="text-dark-400 text-lg">Imagem {selectedImage + 1}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
