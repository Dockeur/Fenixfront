import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: "Fénix-book - maison d'édition a douala",
  description: "Publiez vos ouvrages avec la meilleure maison d’édition à Douala. Accompagnement complet pour auteurs et lecteurs au Cameroun.",
  openGraph: {
    title: "Fénix-book - maison d'édition a douala",
    description: 'Publiez vos ouvrages avec la meilleure maison d’édition à Douala. Accompagnement complet pour auteurs et lecteurs au Cameroun.',
    images: ['/images/home-og.jpg'],
    type: 'website',
    url: 'https://fenix-book.com',
  },
}

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BookStore',
    name: 'Votre Librairie',
    url: 'https://fenix-book.com',
    logo: 'https://fenix-book.com/logo.png', // Assurez-vous que l'URL est absolue
    description: 'Librairie en ligne spécialisée',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CM'
    }
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}