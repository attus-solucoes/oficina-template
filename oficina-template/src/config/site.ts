export const siteConfig = {
  nome: "NOME DA OFICINA",
  slogan: "Excelência em Mecânica Automotiva",
  descricao: "Há mais de 15 anos cuidando do seu veículo com qualidade e transparência.",
  telefone: "(00) 0000-0000",
  whatsapp: "5500000000000",
  whatsappMensagem: "Olá! Gostaria de agendar um serviço.",
  email: "contato@suaoficina.com.br",
  endereco: {
    rua: "Rua Exemplo, 123",
    bairro: "Centro",
    cidade: "São Paulo",
    estado: "SP",
    cep: "00000-000",
    complemento: "",
  },
  googleMaps: {
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976655678847!2d-46.65390492378033!3d-23.56507976139761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1699999999999!5m2!1spt-BR!2sbr",
    linkDireto: "https://maps.google.com/?q=Av+Paulista+Sao+Paulo",
  },
  horarios: { semana: "08:00 - 18:00", sabado: "08:00 - 12:00", domingo: "Fechado" },
  redesSociais: { instagram: "https://instagram.com/suaoficina", facebook: "https://facebook.com/suaoficina", youtube: "" },
  imagens: {
    logo: "/images/logo-placeholder.svg",
    logoAlt: "/images/logo-white-placeholder.svg",
    hero: "/images/hero-placeholder.jpg",
    sobre: "/images/sobre-placeholder.jpg",
    galeria: ["/images/galeria-1.jpg", "/images/galeria-2.jpg", "/images/galeria-3.jpg", "/images/galeria-4.jpg", "/images/galeria-5.jpg", "/images/galeria-6.jpg"],
  },
  servicos: [
    { icone: "Car", titulo: "Motor", descricao: "Diagnóstico completo, retífica, troca de óleo e manutenção preventiva." },
    { icone: "Gauge", titulo: "Suspensão", descricao: "Alinhamento, balanceamento, troca de amortecedores e revisão completa." },
    { icone: "Zap", titulo: "Elétrica", descricao: "Instalação de acessórios, revisão do sistema elétrico e diagnóstico eletrônico." },
    { icone: "Thermometer", titulo: "Ar Condicionado", descricao: "Higienização, recarga de gás e manutenção completa do sistema." },
    { icone: "Disc", titulo: "Freios", descricao: "Troca de pastilhas, discos, fluido de freio e revisão do sistema." },
    { icone: "Wrench", titulo: "Revisão Geral", descricao: "Check-up completo com mais de 50 itens verificados." },
  ],
  depoimentos: [
    { nome: "Carlos Silva", texto: "Melhor oficina da região! Profissionais competentes e honestos.", estrelas: 5 },
    { nome: "Ana Paula", texto: "Atendimento impecável e preço justo. Resolveram meu problema rapidamente.", estrelas: 5 },
    { nome: "Roberto Almeida", texto: "Transparência total no orçamento. Confio meu carro de olhos fechados.", estrelas: 5 },
  ],
  diferenciais: [
    { numero: "15+", texto: "Anos de experiência" },
    { numero: "5.000+", texto: "Clientes satisfeitos" },
    { numero: "98%", texto: "Taxa de aprovação" },
    { numero: "24h", texto: "Orçamento rápido" },
  ],
  sobre: {
    titulo: "Tradição e Confiança em Cada Serviço",
    subtitulo: "Conheça Nossa História",
    paragrafos: [
      "Fundada em 2009, nossa oficina nasceu do sonho de oferecer um serviço mecânico diferenciado.",
      "Contamos com uma equipe de mecânicos certificados e equipamentos de última geração.",
      "Nosso objetivo é simples: cuidar do seu veículo como se fosse nosso.",
    ],
  },
  seo: {
    titulo: "Nome da Oficina | Mecânica Automotiva de Confiança",
    descricao: "Oficina mecânica especializada em manutenção preventiva e corretiva. Motor, suspensão, freios, elétrica e ar condicionado.",
    palavrasChave: "oficina mecânica, mecânico, carro, manutenção automotiva",
    ogImage: "/images/og-image.jpg",
    autor: "Nome da Oficina",
  },
};

export type SiteConfig = typeof siteConfig;
