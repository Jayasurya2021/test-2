import { ArrowRight } from 'lucide-react'
import { IMAGES, LIFE_CATEGORIES } from '../data/siteData'

export function MissionQuoteCategories() {
  return (
    <>
      {/* Dr. Pillai's Mission */}
      <section id="mission" className="bg-sacred-light py-10 sm:py-16 lg:py-20 border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Framed Portrait Image */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="w-full max-w-[380px] p-2 bg-white border border-stone-200 shadow-xs">
                <img
                  src={IMAGES.missionPillai}
                  alt="Dr. Baskaran Pillai in white jacket"
                  className="w-full h-[420px] sm:h-[460px] object-cover object-top"
                />
              </div>
            </div>

            {/* Mission Text */}
            <div className="md:col-span-7 md:pl-8">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-8 h-px bg-stone-400" aria-hidden="true" />
                <span className="text-slate-700 text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
                  FOUNDER &amp; SPIRITUAL SCIENTIST
                </span>
              </div>

              <h2 className="font-['Cormorant_Garamond'] font-medium text-4xl sm:text-5xl text-sky-950 leading-[1.06] mb-6">
                Dr. Pillai&apos;s Mission
              </h2>

              <p className="font-['DM_Sans'] text-slate-700 text-base sm:text-lg lg:text-xl font-normal leading-8 lg:leading-9 max-w-[800px] mb-8">
                Dr. Pillai is a Spiritual Scientist, Academic Scholar, Philanthropist,
                International Speaker, and World Thought Leader who is dedicated to
                bringing science and Religion together to alleviate the pain and
                suffering of the human race.
              </p>

              <a
                href="#courses"
                className="inline-flex justify-center items-center px-8 py-4 bg-white rounded-xs outline outline-1 outline-offset-[-1px] outline-sky-950 text-sky-950 hover:bg-sky-950 hover:text-white transition-colors text-sm font-medium font-['DM_Sans'] leading-5 tracking-wide"
              >
                Learn More
              </a>
            </div>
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
        <div
          className="relative z-10 px-6 sm:px-8 py-16 sm:py-24 bg-blue-200/20 backdrop-blur-xs flex flex-col items-center justify-center gap-6"
        >
          <p className="text-center text-slate-700 text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
            DAILY QUOTE
          </p>

          <blockquote className="max-w-[896px] sm:px-10 text-center text-sky-950 text-3xl sm:text-4xl lg:text-5xl font-medium italic font-['Cormorant_Garamond'] leading-tight lg:leading-[52px]">
            &ldquo;Once you taste the full consciousness and intelligence that the Goddess
            has to give, then you will understand how easy it will be to live life.&rdquo;
          </blockquote>

          <div className="w-12 h-px bg-stone-400" aria-hidden="true" />

          <p className="text-center text-slate-700 text-sm font-medium font-['DM_Sans'] uppercase leading-5 tracking-wide">
            — DR. PILLAI
          </p>
        </div>
      </section>

      {/* Live a 200% Life */}
      <section className="relative bg-white py-16 sm:py-20 overflow-hidden">
        {/* Ambient glows from Figma layout */}
        <div className="w-96 h-96 right-20 -top-24 absolute bg-yellow-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="w-72 h-72 left-1/3 bottom-0 absolute bg-slate-900/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-5 flex flex-col items-start gap-2.5">
              <div className="inline-flex items-center gap-3">
                <div className="w-8 h-px bg-yellow-600" aria-hidden="true" />
                <span className="text-yellow-800 text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-wider">
                  PILLAI CENTER
                </span>
              </div>

              <div className="flex flex-col gap-0.5 mt-1">
                <h2 className="text-slate-900 text-4xl sm:text-5xl font-semibold font-['Cormorant_Garamond'] leading-[1.14]">
                  Live a 200% Life:
                </h2>
                <p className="text-slate-900/90 text-4xl sm:text-5xl font-medium italic font-['Cormorant_Garamond'] leading-[1.14]">
                  100% Spiritual,
                  <br />
                  100% Material!
                </p>
              </div>

              <p className="text-slate-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6 max-w-[440px] mt-1">
                Explore Pillai Center&apos;s online courses with guided mantras and
                meditations crafted for every dimension of your life:
              </p>

              <div className="pt-6 sm:pt-8">
                <a
                  href="#courses"
                  className="px-6 py-3 bg-slate-900 hover:bg-sky-950 rounded-xl shadow-[0px_12px_28px_-8px_rgba(17,28,51,0.38)] inline-flex items-center gap-3 transition-colors"
                >
                  <span className="text-stone-100 text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans'] leading-5 tracking-tight">
                    Begin Your Journey
                  </span>
                  <ArrowRight className="w-4 h-4 text-amber-200" />
                </a>
              </div>
            </div>

            {/* Right 5 Vertical Category Cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {LIFE_CATEGORIES.map((cat) => (
                  <a
                    key={cat.title}
                    href={cat.href}
                    className="group relative h-72 sm:h-80 lg:h-96 rounded-2xl shadow-md outline outline-1 outline-offset-[-1px] outline-slate-900/10 overflow-hidden block"
                  >
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(15,23,42,0) 35%, rgba(15,23,42,0.4) 65%, rgba(15,23,42,0.95) 100%)',
                      }}
                    />
                    <span className="absolute bottom-3.5 left-3 right-3 text-stone-100 text-xs sm:text-sm font-bold font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-wide">
                      {cat.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
