import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { HERO_SLIDES } from '../data/siteData'

export function Hero({ onOpenOverview }) {
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = HERO_SLIDES[activeSlide]
  const total = HERO_SLIDES.length

  const prevSlide = () => setActiveSlide((i) => (i - 1 + total) % total)
  const nextSlide = () => setActiveSlide((i) => (i + 1) % total)

  return (
    <section className="relative overflow-hidden bg-neutral-800 text-white min-h-[500px] lg:h-[550px] flex items-center">
      {/* Right-aligned luminous meditating figure with seamless gradient fade */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 50%, #095958 0%, #042f36 45%, #021a21 100%)',
          }}
        />
        <img
          src={slide.image}
          alt="Meditating luminous spiritual figure surrounded by sacred lotus light"
          className="absolute right-0 top-0 h-full w-full md:w-[68%] lg:w-[58%] object-cover object-center opacity-75 md:opacity-95"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(2,24,31,0.96) 0%, rgba(2,28,35,0.9) 34%, rgba(3,40,46,0.45) 58%, rgba(3,40,46,0.05) 100%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-[1320px] mx-auto w-full px-6 sm:px-8 pt-16 pb-12 lg:pt-20 lg:pb-14 flex flex-col justify-between gap-10">
        <div className="max-w-[672px]">
          <p className="text-xs font-medium font-['Inter'] uppercase leading-4 tracking-wider text-white/90 mb-4">
            {slide.eyebrow}
          </p>

          <h1 className="font-['Cormorant_Garamond'] font-normal text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-white mb-5">
            {slide.titleLine1}
            <br />
            {slide.titleLine2}
          </h1>

          <p className="font-['Inter'] text-sm sm:text-base font-normal leading-7 text-white/90 max-w-[576px] mb-8">
            {slide.description}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#courses"
              className="px-7 pt-3 pb-3.5 bg-white hover:bg-slate-100 text-neutral-800 text-xs font-medium font-['Inter'] uppercase leading-4 tracking-wider rounded-xs transition-colors"
            >
              {slide.primaryCta}
            </a>

            <button
              type="button"
              onClick={() => onOpenOverview(slide)}
              className="px-7 pt-3 pb-3.5 rounded-xs outline outline-1 outline-offset-[-1px] outline-white/60 hover:bg-white/10 text-white text-xs font-medium font-['Inter'] uppercase leading-4 tracking-wider transition-colors cursor-pointer"
            >
              {slide.secondaryCta}
            </button>
          </div>
        </div>

        {/* Bottom Divider + Pagination Dots + Circular Prev/Next Buttons */}
        <div className="pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.eyebrow + idx}
                type="button"
                role="tab"
                aria-selected={idx === activeSlide}
                aria-label={`Show hero slide ${idx + 1}`}
                onClick={() => setActiveSlide(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide ? 'w-8 bg-white' : 'w-3 bg-white/40 hover:bg-white/65'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="w-10 h-10 rounded-full outline outline-1 outline-offset-[-1px] outline-white/30 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="w-10 h-10 rounded-full outline outline-1 outline-offset-[-1px] outline-white/30 hover:bg-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
