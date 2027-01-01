export const site = {
  name: 'Seelieve',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  title: 'Criação de Sites, SEO e Automações | Seelieve',
  description:
    'A Seelieve cria sites, trabalha o SEO da sua empresa no Google e automatiza o atendimento. Peça seu orçamento pelo WhatsApp.',
  phone: '5513981562144',
  phoneLabel: '(13) 98156-2144',
  instagram: 'https://www.instagram.com/seelieve.digital/',
  whatsApp: 'https://wa.me/5513981562144/',
} as const;

export const whatsappUrl = (text = 'Olá, Seelieve! Quero pedir um orçamento.') =>
  `https://wa.me/${site.phone}?text=${encodeURIComponent(text)}`;
