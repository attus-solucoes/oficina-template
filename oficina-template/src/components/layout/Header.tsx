'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { Button } from '../ui/Button';

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#depoimentos', label: 'Depoimentos' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const whatsappLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMensagem)}`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-950/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`} initial={{ y: -100 }} animate={{ y: 0 }}>
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-20">
          <a href="#inicio" className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-heading font-bold text-xl">{siteConfig.nome.charAt(0)}</span>
            </div>
            <div className="hidden sm:block">
              <span className="block font-heading font-bold text-white text-lg">SEU LOGO AQUI</span>
              <span className="block text-xs text-dark-400 uppercase tracking-wider">{siteConfig.slogan}</span>
            </div>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-dark-200 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors">{link.label}</a>
            ))}
          </div>
          <div className="hidden lg:block">
            <Button href={whatsappLink} icon={<Phone size={18} />} iconPosition="left" size="sm">Agendar</Button>
          </div>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden p-2 text-white">{isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}</button>
        </nav>
      </div>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden bg-dark-900 border-t border-dark-800 overflow-hidden">
            <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-dark-200 hover:text-primary-500 font-medium text-lg py-2 border-b border-dark-800">{link.label}</a>
              ))}
              <Button href={whatsappLink} icon={<Phone size={18} />} iconPosition="left" fullWidth className="mt-4">Agendar Serviço</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
