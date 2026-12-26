import { ArrowRight, ChevronRight, Play } from 'lucide-react'
import { CURRENT_EVENTS, IMAGES, VIDEOS } from '../data/siteData'
import { Reveal } from './Reveal'

export function VideosAndEvents({ onSelectVideo, onRegisterEvent }) {
  return (
    <>
      {/* Videos Uploaded */}
      <section id="videos" className="bg-sacred-light py-16 sm:py-24 border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <Reveal className="pb-6 border-b border-stone-200 flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-1.5">
              <span className="text-slate-600 text-[11px] font-semibold uppercase tracking-[0.22em]">
                VIDEO LIBRARY
              </span>
              <h2 className="font-serif font-medium text-4xl sm:text-5xl text-sky-950 leading-[1.08] tracking-[-0.015em]">
                Videos Uploaded
              </h2>
            </div>

            <a
              href="#videos"
              onClick={(e) => {
                e.preventDefault()
                onSelectVideo(VIDEOS[0])
              }}
              className="group px-5 py-3 border border-sky-950/60 hover:bg-sky-950 hover:text-white hover:border-sky-950 text-sky-950 transition-all inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] rounded-[3px]"
            >
              <span>See More Videos</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {VIDEOS.map((video, idx) => (
              <Reveal key={video.id} delay={idx * 90}>
                <article className="group flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectVideo(video)}
                    className="relative w-full aspect-[16/10] bg-stone-100 rounded-xl border border-stone-200 overflow-hidden block text-left cursor-pointer shadow-xs group-hover:shadow-lg group-hover:-translate-y-1 transition-all duration-300"
                  >
                    <img
                      src={video.image}
                      alt={video.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <span className="w-12 h-12 bg-white/95 rounded-full border border-sky-950/20 flex items-center justify-center text-sky-950 group-hover:scale-110 transition-transform duration-300 shadow-md">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </span>
                    </div>
                  </button>

                  <div className="flex flex-col gap-1.5 px-0.5">
                    <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-[0.16em]">
                      {video.category} &middot; {video.duration}
                    </p>

                    <h3 className="text-sky-950 text-xl sm:text-[22px] font-semibold font-serif leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectVideo(video)}
                        className="text-left group-hover:text-sky-800 transition-colors cursor-pointer"
                      >
                        {video.title}
                      </button>
                    </h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Current Events (Sky-950 Auditorium Banner + Overlapping Cards) */}
      <section id="events" className="bg-white pb-16 sm:pb-24">
        <div className="relative bg-sky-950 text-white pt-16 sm:pt-20 pb-28 sm:pb-32 overflow-hidden">
          <img
            src={IMAGES.eventsBanner}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-sky-950/65 to-sky-950/90" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-8 flex flex-wrap items-end justify-between gap-6">
            <Reveal className="max-w-xl flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-200 rounded-full animate-pulse" />
                <span className="text-amber-100 text-[11px] font-bold uppercase tracking-[0.2em]">
                  LIVE &amp; ON-DEMAND
                </span>
              </div>

              <h2 className="text-white text-4xl sm:text-5xl font-medium font-serif leading-[1.1] tracking-[-0.015em]">
                Current Events
              </h2>

              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
                Join Dr. Pillai live or on-demand for transformative sessions on
                consciousness, sound, and manifestation.
              </p>
            </Reveal>

            <Reveal delay={120}>
              <a
                href="#events"
                onClick={(e) => {
                  e.preventDefault()
                  onRegisterEvent(CURRENT_EVENTS[0])
                }}
                className="group px-6 py-3 border border-white/60 hover:bg-white hover:text-sky-950 transition-all text-white text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center gap-2 rounded-[3px]"
              >
                <span>See All Events</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </div>

        {/* 3 Overlapping Event Cards */}
        <div className="relative z-20 max-w-6xl mx-auto px-6 sm:px-8 -mt-16 sm:-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CURRENT_EVENTS.map((ev, idx) => (
              <Reveal key={ev.id} delay={idx * 95}>
                <article className="group bg-white rounded-xl shadow-[0_14px_34px_rgba(7,30,52,0.09)] hover:shadow-[0_22px_48px_rgba(7,30,52,0.14)] hover:-translate-y-1.5 border border-stone-200/80 overflow-hidden flex flex-col justify-between h-full transition-all duration-300">
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-slate-900">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="p-6 flex flex-col gap-2">
                      <h3 className="text-slate-900 text-2xl font-medium font-serif leading-snug">
                        {ev.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pt-4 pb-6 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onRegisterEvent(ev)}
                      className="group/btn w-full px-6 py-2.5 bg-slate-900 hover:bg-sky-950 rounded-full flex justify-center items-center gap-2 text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                    >
                      <span>Register for Free</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
