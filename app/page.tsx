import { Metadata } from 'next'
import Hero from '../components/hero'
// Import komponen lain yang diperlukan
 import Portfolio from '../components/portfolio-grid'
 import ProcessSteps from "../components/process-steps"
import TestimonialsSlider from "../components/testimonials-slider"

// Metadata untuk SEO
export const metadata: Metadata = {
  title: 'Arsitek Studio - Menciptakan Ruang dengan Visi | Jasa Arsitek Professional',
  description: 'Arsitek Studio menyediakan jasa desain arsitektur minimalis dan elegan. 200+ proyek selesai, 5+ tahun pengalaman. Konsultasi gratis untuk rumah, villa, dan bangunan komersial.',
  keywords: 'jasa arsitek, desain rumah minimalis, arsitek professional, desain bangunan, konsultasi arsitektur, arsitek indonesia',
  authors: [{ name: 'Arsitek Studio' }],
  creator: 'Arsitek Studio',
  publisher: 'Arsitek Studio',
  openGraph: {
    title: 'Arsitek Studio - Menciptakan Ruang dengan Visi',
    description: 'Jasa arsitektur professional dengan desain minimalis dan elegan. 200+ proyek berhasil diselesaikan.',
    url: 'https://arsitekstudio.com',
    siteName: 'Arsitek Studio',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Arsitek Studio - Professional Architecture Design'
      }
    ],
    locale: 'id_ID',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arsitek Studio - Menciptakan Ruang dengan Visi',
    description: 'Jasa arsitektur professional dengan desain minimalis dan elegan.',
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80']
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1
    }
  },
  verification: {
    google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code'
  }
}

// ISR Configuration - Revalidate setiap 24 jam
export const revalidate = 86400 // 24 hours in seconds

// Generate static params jika diperlukan
export async function generateStaticParams() {
  // Jika ada dynamic routes, define di sini
  return []
}

// Fetch data untuk ISR (jika ada)
async function getHomePageData() {
  // Simulasi fetch data dari CMS/API
  // const portfolioData = await fetch('https://api.arsitekstudio.com/portfolio', {
  //   next: { revalidate: 3600 } // Revalidate portfolio setiap 1 jam
  // })
  
  // const testimonialsData = await fetch('https://api.arsitekstudio.com/testimonials', {
  //   next: { revalidate: 7200 } // Revalidate testimonials setiap 2 jam
  // })

  // Untuk sekarang return static data
  return {
    portfolio: [
      {
        id: 1,
        name: "Villa Modern Minimalis",
        description: "Desain villa dengan konsep minimalis yang menggabungkan material kayu dan kaca",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        name: "Kantor Corporate",
        description: "Bangunan kantor 10 lantai dengan fasad kaca modern dan sistem green building",
        image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
      // Add more portfolio items
    ],
    testimonials: [
      {
        id: 1,
        name: "Budi Santoso",
        role: "CEO PT Maju Jaya",
        content: "Arsitek Studio berhasil mewujudkan visi kami untuk kantor yang modern dan sustainable.",
        rating: 5
      }
      // Add more testimonials
    ]
  }
}

export default async function HomePage() {
  // Fetch data untuk ISR
  const pageData = await getHomePageData()

  return (
    <main className="min-h-screen flex-col pt-16">
      {/* Hero Section */}
      <Hero />
       <section id="portofolio" className="container mx-auto px-4 py-12 md:py-16">
        <h2 className="mb-8 text-pretty text-3xl font-semibold tracking-tight md:text-4xl">Portofolio</h2>
        <Portfolio />
      </section>
       
        <section id="layanan" className="container mx-auto px-4 py-12 md:py-16">
        <h2 className="mb-8 text-pretty text-3xl font-semibold tracking-tight md:text-4xl">Proses Kami</h2>
        <ProcessSteps />
      </section>
      
      <section className="container mx-auto px-4 py-12 md:py-16">
        <h2 className="mb-8 text-pretty text-3xl font-semibold tracking-tight md:text-4xl">Testimoni Klien</h2>
        <TestimonialsSlider />
      </section>
    </main>
  )
}