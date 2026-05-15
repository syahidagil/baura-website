import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: {
    default:  'UD. Baura — Premium Seafood Distributor | Lombok Timur',
    template: '%s | UD. Baura',
  },
  description:
    'UD. Baura adalah pengepul dan distributor hasil laut terpercaya di Lombok Timur sejak 1993. Supplier tuna segar, cakalang, kakap, dan berbagai komoditas ikan premium untuk pasar domestik dan ekspor.',
  keywords: [
    'UD Baura', 'pengepul ikan Lombok', 'distributor seafood NTB',
    'supplier tuna Lombok Timur', 'ekspor ikan Indonesia', 'labuhan lombok ikan',
    'seafood supplier Lombok', 'fresh tuna Indonesia',
  ],
  authors:   [{ name: 'UD. Baura', url: 'https://udbaura.com' }],
  creator:   'UD. Baura',
  openGraph: {
    type:        'website',
    locale:      'id_ID',
    url:         'https://udbaura.com',
    siteName:    'UD. Baura',
    title:       'UD. Baura — Premium Seafood Distributor',
    description: 'Pengepul & distributor hasil laut premium dari Lombok Timur. Terpercaya sejak 1993.',
    images: [{
      url:    '/images/og-image.jpg',
      width:  1200,
      height: 630,
      alt:    'UD. Baura Seafood Distributor',
    }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'UD. Baura — Premium Seafood Distributor',
    description: 'Pengepul & distributor hasil laut premium dari Lombok Timur.',
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://udbaura.com',
    languages: {
      'id': 'https://udbaura.com',
      'en': 'https://udbaura.com/en',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#021520" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
