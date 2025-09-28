import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '../components/header'
import Footer from '../components/footer'
import FloatingWhatsApp from '../components/floating-whatsapp'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://arsitekstudio.com'),
  title: {
    template: '%s | Arsitek Studio',
    default: 'Arsitek Studio - Menciptakan Ruang dengan Visi'
  },
  description: 'Arsitek Studio menyediakan jasa desain arsitektur minimalis dan elegan dengan pengalaman 5+ tahun.',
  generator: 'Next.js',
  applicationName: 'Arsitek Studio',
  referrer: 'origin-when-cross-origin',
  keywords: ['jasa arsitek', 'desain rumah', 'arsitektur minimalis', 'arsitek professional'],
  authors: [{ name: 'Arsitek Studio', url: 'https://arsitekstudio.com' }],
  creator: 'Arsitek Studio',
  publisher: 'Arsitek Studio',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
      }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={inter.variable}>
      <head>
        {/* Preload critical resources */}
        <link
          rel="preload"
          href="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          as="image"
        />
        {/* Preconnect to external domains */}
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        
        {/* Theme color for mobile browsers */}
        <meta name="theme-color" content="#F59E0B" />
        <meta name="msapplication-TileColor" content="#F59E0B" />
        
        {/* Viewport meta tag for responsive design */}
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        
        {/* Floating WhatsApp Component */}
        <FloatingWhatsApp />
        
        {/* Optional: Add structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ArchitecturalService",
              "name": "Arsitek Studio",
              "description": "Jasa arsitektur professional dengan desain minimalis dan elegan",
              "url": "https://arsitekstudio.com",
              "logo": "https://arsitekstudio.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+62-21-1234-5678",
                "contactType": "customer service",
                "availableLanguage": ["Indonesian", "English"]
              },
              "areaServed": {
                "@type": "Country",
                "name": "Indonesia"
              },
              "serviceType": [
                "Residential Architecture",
                "Commercial Architecture", 
                "Interior Design",
                "Architectural Consultation"
              ]
            })
          }}
        />
      </body>
    </html>
  )
}