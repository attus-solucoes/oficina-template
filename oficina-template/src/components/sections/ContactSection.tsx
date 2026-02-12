'use client';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Navigation, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { SectionTitle } from '../ui/SectionTitle';
import { AnimateOnScroll, StaggerContainer, StaggerItem } from '../ui/AnimateOnScroll';
import { Button } from '../ui/Button';

const contactInfo = [
  { icon: Phone, label: 'Telefone', value: siteConfig.telefone, href: `tel:${siteConfig.telefone.replace(/\D/g, '')}`, color: 'from-blue-500 to-blue-600' },
  { icon: MessageCircle, label: 'WhatsApp', value: siteConfig.telefone, href: `https://wa.me/${siteConfig.whatsapp}`, color: 'from-green-500 to-green-600' },
  { icon: Mail, label: 'E-mail', value: siteConfig.email, href: `mailto:${siteConfig.email}`, color: 'from-primary-500 to-primary-600' },
  { icon: MapPin, label: 'Endereço', value: `${siteConfig.endereco.rua}, ${siteConfig.endereco.bairro}`, href: siteConfig.googleMaps.linkDireto, color: 'from-red-500 to-red-600' },
];

export function ContactSection() {
  const whatsappLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(siteConfig.whatsappMensagem)}`;

  return (
    <section id="contato" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-dark-950" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle subtitle="Contato" title="Fale Conosco" description="Estamos prontos para atender você." className="mb-16" />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <StaggerContainer className="grid sm:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((item, index) => (
                <StaggerItem key={index}>
                  <motion.a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined} className="group block p-6 bg-dark-900/50 border border-dark-800 rounded-xl hover:border-primary-500/50 transition-all" whileHover={{ y: -5 }}>
                    <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-4 shadow-lg`}><item.icon size={24} className="text-white" /></div>
                    <span className="block text-dark-400 text-sm uppercase tracking-wider mb-1">{item.label}</span>
                    <span className="block text-white font-medium group-hover:text-primary-400 transition-colors">{item.value}</span>
                  </motion.a>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <AnimateOnScroll direction="up" delay={0.2}>
              <div className="bg-dark-900/50 border border-dark-800 rounded-xl p-6 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center"><Clock size={20} className="text-primary-500" /></div>
                  <h3 className="font-heading font-bold text-white text-lg">Horário de Funcionamento</h3>
                </div>
                <div className="space-y-2 text-dark-300">
                  <div className="flex justify-between"><span>Segunda a Sexta</span><span className="text-white font-medium">{siteConfig.horarios.semana}</span></div>
                  <div className="flex justify-between"><span>Sábado</span><span className="text-white font-medium">{siteConfig.horarios.sabado}</span></div>
                  <div className="flex justify-between"><span>Domingo</span><span className="text-dark-500">{siteConfig.horarios.domingo}</span></div>
                </div>
              </div>
            </AnimateOnScroll>

            <AnimateOnScroll direction="up" delay={0.3}>
              <Button href={whatsappLink} size="lg" icon={<MessageCircle size={20} />} iconPosition="left" fullWidth className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">Chamar no WhatsApp</Button>
            </AnimateOnScroll>
          </div>

          <AnimateOnScroll direction="left" delay={0.2}>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-dark-800 bg-dark-900">
                <div className="aspect-square md:aspect-[4/3]">
                  <iframe src={siteConfig.googleMaps.embedUrl} width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização" className="grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500" />
                </div>
              </div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="absolute -bottom-6 left-4 right-4 bg-dark-900/95 backdrop-blur-md border border-dark-700 rounded-xl p-4 shadow-xl">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center"><MapPin size={20} className="text-white" /></div>
                    <div>
                      <p className="text-white font-medium text-sm">{siteConfig.endereco.rua}</p>
                      <p className="text-dark-400 text-sm">{siteConfig.endereco.bairro}, {siteConfig.endereco.cidade}</p>
                    </div>
                  </div>
                  <a href={siteConfig.googleMaps.linkDireto} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-dark-700 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-colors"><Navigation size={18} className="text-white" /></a>
                </div>
              </motion.div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
