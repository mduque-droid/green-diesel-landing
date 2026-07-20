'use client'

import { useState } from 'react'
import { siteContent } from '@/lib/content'
import { IconChevronLeft, IconChevronRight } from '@/components/ui/icons'

const { videos } = siteContent

export default function VideoCarousel() {
  const [current, setCurrent] = useState(0)
  const total = videos.items.length

  const prev = () => setCurrent((c) => (c - 1 + total) % total)
  const next = () => setCurrent((c) => (c + 1) % total)

  return (
    <section className="bg-slate-950 py-12 lg:py-16" id="videos">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-[#60b22e] text-xs font-bold tracking-widest">{videos.label}</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {videos.headline}
          </h2>
          <p className="mt-2 text-slate-400 text-sm">{videos.sub}</p>
        </div>

        <div className="flex flex-col items-center gap-4">
          {/* Carousel */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              aria-label="Video anterior"
              className="flex-shrink-0 w-9 h-9 rounded-full border border-slate-700 text-slate-400 hover:border-[#60b22e] hover:text-[#60b22e] flex items-center justify-center transition-colors"
            >
              <IconChevronLeft className="w-4 h-4" />
            </button>

            {/* Fixed size container — evita que aspect-[9/16] escale sin límite */}
            <div className="w-[240px] h-[426px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 flex-shrink-0">
              <iframe
                src={`https://www.tiktok.com/embed/v2/${videos.items[current].id}`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={videos.items[current].title}
              />
            </div>

            <button
              onClick={next}
              aria-label="Siguiente video"
              className="flex-shrink-0 w-9 h-9 rounded-full border border-slate-700 text-slate-400 hover:border-[#60b22e] hover:text-[#60b22e] flex items-center justify-center transition-colors"
            >
              <IconChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dots + handle en una fila */}
          <div className="flex items-center gap-4">
            <div className="flex gap-2" role="tablist" aria-label="Navegación de videos">
              {videos.items.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Video ${i + 1}`}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === current ? 'bg-[#60b22e] w-6' : 'bg-slate-700 hover:bg-slate-500 w-2'
                  }`}
                />
              ))}
            </div>
            <a
              href="https://www.tiktok.com/@green.diesel1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 hover:text-[#60b22e] text-xs transition-colors"
            >
              @green.diesel1
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
