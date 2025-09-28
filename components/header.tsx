"use client"

import Link from "next/link"
import { useState, useEffect } from "react"

// Utility function untuk menggabungkan className
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#portofolio", label: "Portofolio" },
  { href: "#layanan", label: "Layanan" },
  { href: "#kontak", label: "Kontak" },
]

// Custom scroll function for smooth scrolling
const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId.replace('#', ''))
  if (element) {
    element.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start' 
    })
  }
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const sectionId = href.replace('#', '')
    scrollToSection(sectionId)
    setOpen(false) // Close mobile menu
  }

  return (
    <header className={cn(
      "fixed top-0 w-full z-50 transition-all duration-300",
      scrolled 
        ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100" 
        : "bg-white/80 backdrop-blur-sm"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link 
            href="/"
            className="flex items-center space-x-2 text-xl lg:text-2xl font-bold text-gray-900 tracking-tight hover:text-amber-600 transition-colors duration-300"
          >
            {/* Custom Architecture Icon */}
            <div className="w-8 h-8 lg:w-10 lg:h-10 relative">
              <svg viewBox="0 0 40 40" className="w-full h-full fill-current">
                <rect x="2" y="30" width="36" height="6" className="fill-amber-600" />
                <polygon points="6,30 10,20 14,30" className="fill-gray-700" />
                <polygon points="14,30 18,15 22,30" className="fill-amber-600" />
                <polygon points="22,30 26,18 30,30" className="fill-gray-700" />
                <polygon points="30,30 34,22 38,30" className="fill-amber-600" />
                <circle cx="20" cy="12" r="2" className="fill-amber-500" />
              </svg>
            </div>
            <span className="text-gray-900">Arsitek</span>
            <span className="text-amber-600">Studio</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="relative px-3 py-2 text-sm lg:text-base font-medium text-gray-700 hover:text-gray-900 transition-all duration-300 group cursor-pointer"
              >
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-amber-600 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#kontak"
              onClick={(e) => handleNavClick(e, "#kontak")}
              className="group relative bg-gradient-to-r from-amber-600 to-yellow-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <span className="relative z-10">Konsultasi Gratis</span>
              {/* Custom Arrow Icon */}
              <div className="inline-block ml-2 w-4 h-4 relative z-10">
                <svg viewBox="0 0 16 16" className="w-full h-full fill-current transform group-hover:translate-x-1 transition-transform duration-300">
                  <path d="M8 0l8 8-8 8v-4H0V4h8V0z"/>
                </svg>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
            aria-expanded="false"
          >
            <span className="sr-only">Open main menu</span>
            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
              <div className={cn(
                "h-0.5 w-6 bg-current transform transition-all duration-300",
                open ? "rotate-45 translate-y-1.5" : ""
              )}></div>
              <div className={cn(
                "h-0.5 w-6 bg-current transition-all duration-300",
                open ? "opacity-0" : ""
              )}></div>
              <div className={cn(
                "h-0.5 w-6 bg-current transform transition-all duration-300",
                open ? "-rotate-45 -translate-y-1.5" : ""
              )}></div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={cn(
        "md:hidden transition-all duration-300 ease-in-out",
        open 
          ? "max-h-96 opacity-100" 
          : "max-h-0 opacity-0 overflow-hidden"
      )}>
        <div className="bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="block text-base font-medium text-gray-700 hover:text-amber-600 hover:bg-gray-50 px-3 py-2 rounded-lg transition-all duration-200 cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-gray-100">
              <a
                href="#kontak"
                onClick={(e) => handleNavClick(e, "#kontak")}
                className="group relative block w-full text-center bg-gradient-to-r from-amber-600 to-yellow-500 text-white px-6 py-3 rounded-full text-sm font-semibold hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer"
              >
                <span className="relative z-10">Konsultasi Gratis</span>
                {/* Custom Arrow Icon */}
                <div className="inline-block ml-2 w-4 h-4 relative z-10">
                  <svg viewBox="0 0 16 16" className="w-full h-full fill-current transform group-hover:translate-x-1 transition-transform duration-300">
                    <path d="M8 0l8 8-8 8v-4H0V4h8V0z"/>
                  </svg>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-amber-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}