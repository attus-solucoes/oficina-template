import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: siteConfig.seo.titulo,
  description: siteConfig.seo.descricao,
  keywords: siteConfig.seo.palavrasChave,
  authors: [{ name: siteConfig.seo.autor }],
  metadataBase: new URL('https://suaoficina.com.br'),
  openGraph: {
    title: siteConfig.seo.titulo,
    description: siteConfig.seo.descricao,
    images: [{ url: siteConfig.seo.ogImage, width: 1200, height: 630 }],
    locale: 'pt_BR',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#f97316" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'AutoRepair',
              name: siteConfig.nome,
              description: siteConfig.descricao,
              telephone: siteConfig.telefone,
              email: siteConfig.email,
              address: {
                '@type': 'PostalAddress',
                streetAddress: siteConfig.endereco.rua,
                addressLocality: siteConfig.endereco.cidade,
                addressRegion: siteConfig.endereco.estado,
                postalCode: siteConfig.endereco.cep,
                addressCountry: 'BR',
              },
            }),
          }}
        />
      </head>
      <body className="font-body antialiased bg-dark-950 text-dark-50">{children}</body>
    </html>
  );
}
