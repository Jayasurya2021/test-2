import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ACADEMY_COURSES, MEDITATIONS } from '../data/siteData'
import { Reveal } from './Reveal'

export function MeditationsAndCourses({ onSelectCourse, onSelectMeditation }) {
  const [coursePage, setCoursePage] = useState(0)
  const totalPages = ACADEMY_COURSES.length
  const visibleCourses = ACADEMY_COURSES[coursePage]

  return (
    <>
      {/* Free Meditation & Resources */}
      <section id="meditations" className="bg-white py-16 sm:py-24 border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col items-center gap-12">
          <Reveal className="max-w-2xl flex flex-col items-center gap-3 text-center">
            <p className="text-slate-500 text-[11px] font-semibold uppercase tracking-[0.26em]">
              COMPLIMENTARY PRACTICES
            </p>
            <h2 className="text-teal-950 text-4xl sm:text-5xl font-medium font-serif leading-[1.08] tracking-[-0.015em]">
              Free Meditation &amp; Resources
            </h2>
            <div className="w-12 h-px bg-amber-500/50 mt-1" aria-hidden="true" />
          </Reveal>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEDITATIONS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 85}>
                <button
                  type="button"
                  onClick={() => onSelectMeditation(item)}
                  className="group relative h-80 sm:h-[340px] bg-stone-100 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1.5 border border-slate-900/10 overflow-hidden text-left cursor-pointer block w-full transition-all duration-300"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(17,24,39,0) 35%, rgba(17,24,39,0.45) 65%, rgba(17,24,39,0.92) 100%)',
                    }}
                  />

                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col gap-1.5">
                    <p className="text-white/75 text-[10px] font-semibold uppercase tracking-[0.2em]">
                      {item.eyebrow}
                    </p>
                    <div className="flex items-end justify-between gap-2">
                      <h3 className="text-white text-2xl font-medium font-serif leading-tight">
                        {item.title}
                      </h3>
                      <span className="w-8 h-8 bg-white/20 backdrop-blur-xs rounded-full group-hover:bg-white group-hover:text-sky-950 text-white flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pillai Academy Courses */}
      <section id="courses" className="bg-sacred-light py-16 sm:py-24 border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col gap-10">
          <Reveal className="pb-6 border-b border-stone-200 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="text-amber-700 text-[11px] font-bold uppercase tracking-[0.22em]">
                FEATURED CURRICULUM
              </p>
              <h2 className="text-slate-900 text-4xl sm:text-5xl font-medium font-serif leading-[1.08] tracking-[-0.015em]">
                Pillai Academy Courses
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous courses"
                onClick={() => setCoursePage((p) => (p - 1 + totalPages) % totalPages)}
                className={`w-10 h-10 bg-white rounded-full border border-sky-950 text-sky-950 hover:bg-sky-950 hover:text-white flex items-center justify-center transition-all cursor-pointer ${
                  coursePage === 0 ? 'opacity-45 hover:opacity-100' : 'opacity-100'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next courses"
                onClick={() => setCoursePage((p) => (p + 1) % totalPages)}
                className="w-10 h-10 bg-sky-950 hover:bg-slate-900 hover:scale-105 rounded-full border border-sky-950 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>

          <div key={coursePage} className="grid grid-cols-1 lg:grid-cols-2 gap-7 animate-hero-in">
            {visibleCourses.map((course) => (
              <article
                key={course.id}
                className="group bg-white rounded-tl-3xl rounded-br-3xl shadow-[0px_6px_24px_rgba(18,38,45,0.05)] hover:shadow-[0px_18px_40px_rgba(18,38,45,0.11)] hover:-translate-y-1 border border-stone-200 flex flex-col sm:flex-row overflow-hidden transition-all duration-300"
              >
                <div className="sm:w-52 h-56 sm:h-auto bg-stone-200 shrink-0 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sky-950 text-[11px] font-bold uppercase tracking-[0.16em]">
                        {course.eyebrow}
                      </span>
                      <span className="px-2.5 py-0.5 bg-stone-100 rounded-full border border-stone-200 text-slate-600 text-[11px] font-medium whitespace-nowrap">
                        {course.badge}
                      </span>
                    </div>

                    <h3 className="text-slate-900 text-2xl font-medium font-serif leading-snug mt-0.5">
                      {course.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="group/btn px-5 py-2 bg-sky-950 hover:bg-slate-900 rounded-full inline-flex items-center gap-2 text-white text-xs font-semibold tracking-tight transition-colors cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
