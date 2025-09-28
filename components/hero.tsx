"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden" aria-label="Hero">
      {/* Background image menggunakan Next.js Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="https://plus.unsplash.com/premium_photo-1670360414483-64e6d9ba9038?w=2000&auto=format&fit=crop&q=80&ixlib=rb-4.1.0"
          alt="Modern Interior Design Architecture"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center transition-transform duration-1000 hover:scale-105"
          style={{
            filter: 'grayscale(100%) contrast(1.2) brightness(0.4)'
          }}
        />
      </div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-amber-900/30 z-10" aria-hidden="true" />
      
      {/* Geometric overlay */}
      <div className="absolute inset-0 opacity-10 z-10">
        <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <polygon points="0,0 1200,0 1000,800 0,600" fill="url(#grad1)" />
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#D97706" stopOpacity="0.1"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 mb-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
            <div className="w-2 h-2 bg-amber-500 rounded-full mr-2 animate-pulse"></div>
            <span className="text-sm font-medium text-white/90">Premium Architecture Design</span>
          </div>

          {/* Main heading */}
          <h1 className="mx-auto max-w-4xl text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white mb-6">
            <span className="block">Menciptakan</span>
            <span className="block bg-gradient-to-r from-amber-400 to-yellow-300 bg-clip-text text-transparent">
              Ruang dengan Visi
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
            Transformasi impian arsitektur Anda menjadi kenyataan dengan desain minimalis, 
            elegan dan berkelanjutan yang mencerminkan kepribadian unik Anda.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Link
              href="#portofolio"
              className="group relative px-8 py-4 bg-gradient-to-r from-amber-600 to-yellow-500 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-amber-500/25 transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Lihat Proyek Terbaru
                <svg className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>

            <Link
              href="#kontak"
              className="group px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-semibold text-lg backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all duration-300"
            >
              Konsultasi Gratis
              <svg className="inline ml-2 w-5 h-5 transform group-hover:rotate-12 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-16 pt-8 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-1">200+</div>
              <div className="text-sm text-gray-300">Proyek Selesai</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-1">5+</div>
              <div className="text-sm text-gray-300">Tahun Pengalaman</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-amber-400 mb-1">98%</div>
              <div className="text-sm text-gray-300">Kepuasan Klien</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}