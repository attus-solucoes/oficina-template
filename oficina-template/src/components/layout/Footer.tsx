'use client';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '@/config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMensagem)}`;

  return (
    <footer className="bg-dark-950">
      <div className="border-b border-dark-800">
        <div className="container mx-auto px-4 py-16">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="font-heading font-bold text-2xl md:text-3xl text-white mb-2">Precisa de um orçamento?</h3>
                <p className="text-white/80 text-lg">Entre em contato agora mesmo!</p>
              </div>
              <motion.a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-white text-primary-600 px-8 py-4 rounded-xl font-heading font-bold uppercase tracking-wider hover:bg-dark-50 transition-colors shadow-lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Phone size={20} />
                Chamar no WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-heading font-bold text-xl">{siteConfig.nome.charAt(0)}</span>
              </div>
              <span className="font-heading font-bold text-white text-lg">SEU LOGO</span>
            </div>
            <p className="text-dark-400 mb-6">{siteConfig.descricao}</p>
            <div className="flex gap-3">
              {siteConfig.redesSociais.instagram && <a href={siteConfig.redesSociais.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-dark-800 rounded-lg flex items-center justify-center text-dark-400 hover:bg-primary-500 hover:text-white transition-all"><Instagram size={18} /></a>}
              {siteConfig.redesSociais.facebook && <a href={siteConfig.redesSociais.facebook} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-dark-800 rounded-lg flex items-center justify-center text-dark-400 hover:bg-primary-500 hover:text-white transition-all"><Facebook size={18} /></a>}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {['Início', 'Serviços', 'Sobre', 'Depoimentos', 'Galeria', 'Contato'].map((item) => (
                <li key={item}><a href={`#${item.toLowerCase()}`} className="text-dark-400 hover:text-primary-500 transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6">Serviços</h4>
            <ul className="space-y-3">
              {siteConfig.servicos.slice(0, 6).map((s) => (
                <li key={s.titulo}><a href="#servicos" className="text-dark-400 hover:text-primary-500 transition-colors">{s.titulo}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li><a href={`tel:${siteConfig.telefone.replace(/\D/g, '')}`} className="flex items-start gap-3 text-dark-400 hover:text-primary-500"><Phone size={18} className="flex-shrink-0 mt-1" />{siteConfig.telefone}</a></li>
              <li><a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3 text-dark-400 hover:text-primary-500"><Mail size={18} className="flex-shrink-0 mt-1" />{siteConfig.email}</a></li>
              <li><a href={siteConfig.googleMaps.linkDireto} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-dark-400 hover:text-primary-500"><MapPin size={18} className="flex-shrink-0 mt-1" />{siteConfig.endereco.rua}, {siteConfig.endereco.bairro}</a></li>
              <li className="flex items-start gap-3 text-dark-400"><Clock size={18} className="flex-shrink-0 mt-1" /><div><p>Seg-Sex: {siteConfig.horarios.semana}</p><p>Sáb: {siteConfig.horarios.sabado}</p></div></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-800">
        <div className="container mx-auto px-4 py-6 text-center text-dark-500 text-sm">
          <p>© {currentYear} {siteConfig.nome}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
