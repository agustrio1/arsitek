"use client"

import { useRef } from "react"

const testimonials = [
  {
    quote: "Hasil desainnya fungsional dan sangat elegan. Tim komunikatif sepanjang proses.",
    author: "Dewi, Jakarta",
  },
  {
    quote: "Detail konstruksi rapi dan sesuai rencana. Tepat waktu dan transparan.",
    author: "Rudi, Bandung",
  },
  {
    quote: "Konsep minimalisnya membuat ruang terasa lega dan nyaman ditinggali.",
    author: "Arman, Surabaya",
  },
  {
    quote: "Sangat memahami kebutuhan bisnis kami untuk kantor yang kolaboratif.",
    author: "Sinta, Yogyakarta",
  },
]

export default function TestimonialsSlider() {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (dir: "prev" | "next") => {
    const el = trackRef.current
    if (!el) return
    const card = el.querySelector<HTMLElement>("[data-card]")
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.8
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" })
  }

  return (
    <div className="py-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Testimoni Klien</h3>
        <div className="flex gap-2">
          <button
            onClick={() => scrollByCard("prev")}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 hover:border-amber-300 hover:bg-amber-50 transition-colors"
            aria-label="Sebelumnya"
          >
            <svg className="h-4 w-4 text-gray-600" viewBox="0 0 24 24" fill="none">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <button
            onClick={() => scrollByCard("next")}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600 hover:bg-amber-200 transition-colors"
            aria-label="Berikutnya"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {testimonials.map((t, i) => (
          <div 
            key={i} 
            data-card 
            className="flex-shrink-0 w-80 p-6 bg-white border border-gray-200 rounded-lg snap-start hover:border-amber-200 transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-amber-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  "{t.quote}"
                </p>
                <p className="text-amber-600 text-sm font-medium">
                  {t.author}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-4 gap-1">
        {testimonials.map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-amber-200"></div>
        ))}
      </div>
    </div>
  )
}