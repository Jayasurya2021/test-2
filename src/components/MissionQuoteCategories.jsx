import { ArrowRight } from 'lucide-react'
import { IMAGES, LIFE_CATEGORIES } from '../data/siteData'
import { Reveal } from './Reveal'

export function MissionQuoteCategories() {
  return (
    <>
      {/* Dr. Pillai's Mission */}
      <section id="mission" className="bg-sacred-light py-16 sm:py-24 border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Framed Portrait Image */}
            <Reveal direction="left" className="md:col-span-5 flex justify-center md:justify-end">
              <div className="w-full max-w-[380px] p-2.5 bg-white border border-stone-200 shadow-sm hover:shadow-md transition-shadow duration-500">
                <div className="overflow-hidden">
                  <img
                    src={IMAGES.missionPillai}
                    alt="Dr. Baskaran Pillai in white jacket"
                    className="w-full h-[400px] sm:h-[450px] object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>

            {/* Mission Text */}
            <Reveal direction="right" delay={100} className="md:col-span-7 md:pl-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-stone-400" aria-hidden="true" />
                <span className="text-slate-600 text-[11px] font-semibold uppercase tracking-[0.2em]">
                  FOUNDER &amp; SPIRITUAL SCIENTIST
                </span>
              </div>

              <h2 className="font-serif font-medium text-4xl sm:text-5xl text-sky-950 leading-[1.1] tracking-[-0.015em] mb-5">
                Dr. Pillai&apos;s Mission
              </h2>

              <p className="text-slate-700 text-base sm:text-lg font-normal leading-8 max-w-xl mb-8">
                Dr. Pillai is a Spiritual Scientist, Academic Scholar, Philanthropist,
                International Speaker, and World Thought Leader who is dedicated to
                bringing science and Religion together to alleviate the pain and
                suffering of the human race.
              </p>

              <a
                href="#courses"
                className="inline-flex justify-center items-center px-8 py-3.5 bg-white border border-sky-950 text-sky-950 hover:bg-sky-950 hover:text-white hover:-translate-y-0.5 transition-all text-xs font-semibold uppercase tracking-[0.14em] rounded-[3px]"
              >
                Learn More
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Daily Quote Mountain Banner */}
      <section className="relative overflow-hidden border-b border-stone-200">
        <img
          src={IMAGES.quoteMountains}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="relative z-10 px-6 sm:px-8 py-20 sm:py-28 bg-blue-100/35 backdrop-blur-xs">
          <Reveal direction="scale" className="max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
            <p className="text-slate-600 text-[11px] font-semibold uppercase tracking-[0.24em]">
              DAILY QUOTE
            </p>

            <blockquote className="text-sky-950 text-3xl sm:text-4xl lg:text-[44px] font-medium italic font-serif leading-[1.28] tracking-[-0.01em]">
              &ldquo;Once you taste the full consciousness and intelligence that the Goddess
              has to give, then you will understand how easy it will be to live life.&rdquo;
            </blockquote>

            <div className="w-12 h-px bg-stone-400" aria-hidden="true" />

            <p className="text-slate-700 text-xs font-semibold uppercase tracking-[0.22em]">
              — DR. PILLAI
            </p>
          </Reveal>
        </div>
      </section>

      {/* Live a 200% Life */}
      <section id="categories" className="relative bg-white py-16 sm:py-24 overflow-hidden">
        <div className="w-96 h-96 right-16 -top-24 absolute bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="w-72 h-72 left-1/3 bottom-0 absolute bg-slate-900/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Left Copy */}
            <Reveal direction="left" className="lg:col-span-5 flex flex-col items-start gap-3">
              <div className="inline-flex items-center gap-3">
                <div className="w-8 h-px bg-amber-600" aria-hidden="true" />
                <span className="text-amber-800 text-xs font-bold uppercase tracking-[0.2em]">
                  PILLAI CENTER
                </span>
              </div>

              <div className="mt-1">
                <h2 className="text-slate-900 text-4xl sm:text-[44px] font-semibold font-serif leading-[1.14] tracking-[-0.015em]">
                  Live a 200% Life:
                </h2>
                <p className="text-slate-900/90 text-4xl sm:text-[44px] font-medium italic font-serif leading-[1.14]">
                  100% Spiritual,
                  <br />
                  100% Material!
                </p>
              </div>

              <p className="text-slate-600 text-sm sm:text-base leading-7 max-w-md mt-1">
                Explore Pillai Center&apos;s online courses with guided mantras and
                meditations crafted for every dimension of your life.
              </p>

              <div className="pt-5">
                <a
                  href="#courses"
                  className="group px-6 py-3.5 bg-slate-900 hover:bg-sky-950 hover:-translate-y-0.5 rounded-xl shadow-[0px_12px_28px_-8px_rgba(17,28,51,0.38)] inline-flex items-center gap-3 transition-all"
                >
                  <span className="text-stone-100 text-sm font-semibold tracking-tight">
                    Begin Your Journey
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-200 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>

            {/* Right 5 Vertical Category Cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
                {LIFE_CATEGORIES.map((cat, idx) => (
                  <Reveal key={cat.title} delay={idx * 75} className="h-full">
                    <a
                      href={cat.href}
                      className="group relative h-64 sm:h-72 lg:h-80 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 border border-slate-900/10 overflow-hidden block transition-all duration-300"
                    >
                      <img
                        src={cat.image}
                        alt={cat.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(15,23,42,0) 38%, rgba(15,23,42,0.45) 68%, rgba(15,23,42,0.94) 100%)',
                        }}
                      />
                      <span className="absolute bottom-4 left-3.5 right-3.5 text-stone-100 text-[11px] font-bold uppercase tracking-[0.14em] transition-transform duration-300 group-hover:translate-x-0.5">
                        {cat.title}
                      </span>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
