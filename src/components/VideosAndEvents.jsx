import { ArrowRight, ChevronRight, Play } from 'lucide-react'
import { CURRENT_EVENTS, IMAGES, VIDEOS } from '../data/siteData'

export function VideosAndEvents({ onSelectVideo, onRegisterEvent }) {
  return (
    <>
      {/* Videos Uploaded */}
      <section id="videos" className="bg-sacred-light py-16 sm:py-20 border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="pb-6 border-b border-stone-200 flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-1">
              <span className="text-slate-700 text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
                VIDEO LIBRARY
              </span>
              <div className="w-24 h-px bg-slate-600/40" aria-hidden="true" />
              <h2 className="font-['Cormorant_Garamond'] font-medium text-4xl sm:text-5xl text-sky-950 leading-[1.06] mt-1">
                Videos Uploaded
              </h2>
            </div>

            <a
              href="#videos"
              onClick={(e) => {
                e.preventDefault()
                onSelectVideo(VIDEOS[0])
              }}
              className="px-4 py-3 outline outline-1 outline-offset-[-1px] outline-black hover:bg-sky-950 hover:text-white hover:outline-sky-950 text-sky-950 transition-colors inline-flex items-center gap-1.5 text-sm font-medium font-['DM_Sans'] leading-5 tracking-wide"
            >
              <span>See More Videos</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VIDEOS.map((video) => (
              <article key={video.id} className="group flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  className="relative w-full h-52 sm:h-56 bg-stone-100 rounded-tl-lg rounded-tr-lg outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden block text-left cursor-pointer"
                >
                  <img
                    src={video.image}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 bg-white/95 rounded-full outline outline-1 outline-offset-[-1px] outline-sky-950 flex items-center justify-center text-sky-950 group-hover:scale-110 transition-transform shadow-sm">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>

                <div className="flex flex-col gap-1">
                  <p className="text-slate-700 text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
                    {video.category} &middot; {video.duration}
                  </p>

                  <h3 className="text-sky-950 text-xl font-semibold font-['Cormorant_Garamond'] leading-7">
                    <button
                      type="button"
                      onClick={() => onSelectVideo(video)}
                      className="text-left hover:text-sky-800 transition-colors cursor-pointer"
                    >
                      {video.title}
                    </button>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Current Events (Sky-950 Auditorium Banner + Overlapping Cards) */}
      <section id="events" className="bg-white pb-16 sm:pb-24">
        <div className="relative bg-sky-950 text-white pt-14 sm:pt-16 pb-28 sm:pb-32 overflow-hidden">
          <img
            src={IMAGES.eventsBanner}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-950/75 via-cyan-900/55 to-sky-950/85" />

          <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-16 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-[672px] flex flex-col gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-100 rounded-full" />
                <span className="text-orange-100 text-xs font-bold font-['Lato'] uppercase leading-4 tracking-wide">
                  LIVE &amp; ON-DEMAND
                </span>
              </div>

              <h2 className="text-white text-4xl sm:text-5xl font-semibold font-['Gelasio'] leading-[1.1]">
                Current Events
              </h2>

              <p className="text-blue-100 text-base sm:text-lg font-normal font-['Lato'] leading-6">
                Join Dr. Pillai live or on-demand for transformative sessions on
                consciousness, sound, and manifestation.
              </p>
            </div>

            <a
              href="#events"
              onClick={(e) => {
                e.preventDefault()
                onRegisterEvent(CURRENT_EVENTS[0])
              }}
              className="px-6 py-3 outline outline-1 outline-offset-[-1px] outline-white hover:bg-white/10 transition-colors text-white text-sm font-bold font-['Lato'] leading-5 tracking-tight inline-flex items-center gap-2 shadow-md"
            >
              <span>See All Events</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 3 Overlapping Event Cards */}
        <div className="relative z-20 max-w-[1152px] mx-auto px-6 sm:px-8 -mt-16 sm:-mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CURRENT_EVENTS.map((ev) => (
              <article
                key={ev.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col justify-between border border-stone-100"
              >
                <div>
                  <div className="h-52 sm:h-56 overflow-hidden bg-slate-900">
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6 flex flex-col gap-1.5">
                    <h3 className="text-slate-900 text-xl font-semibold font-['Gelasio'] leading-7">
                      {ev.title}
                    </h3>
                    <p className="text-zinc-700 text-sm sm:text-base font-normal font-['Lato'] leading-5">
                      {ev.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pt-4 pb-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => onRegisterEvent(ev)}
                    className="w-full px-6 py-2.5 bg-slate-900 hover:bg-sky-950 rounded-lg flex justify-center items-center gap-2 text-white text-sm font-bold font-['Lato'] leading-5 tracking-tight transition-colors cursor-pointer"
                  >
                    <span>Register for Free</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
