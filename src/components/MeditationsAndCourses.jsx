import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { ACADEMY_COURSES, MEDITATIONS } from '../data/siteData'

export function MeditationsAndCourses({ onSelectCourse, onSelectMeditation }) {
  const [coursePage, setCoursePage] = useState(0)
  const totalPages = ACADEMY_COURSES.length
  const visibleCourses = ACADEMY_COURSES[coursePage]

  return (
    <>
      {/* Free Meditation & Resources */}
      <section id="meditations" className="bg-white py-16 sm:py-20 border-b border-stone-200">
        <div className="max-w-[1152px] mx-auto px-6 sm:px-8 flex flex-col items-center gap-12">
          <div className="max-w-[672px] flex flex-col items-center gap-3 text-center">
            <p className="text-slate-600 text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-[2.64px]">
              COMPLIMENTARY PRACTICES
            </p>
            <h2 className="text-teal-950 text-4xl sm:text-5xl font-medium font-['Cormorant_Garamond'] leading-[1.05] pb-1">
              Free Meditation &amp; Resources
            </h2>
            <div className="w-12 h-px bg-orange-300/60" aria-hidden="true" />
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MEDITATIONS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMeditation(item)}
                className="group relative h-80 sm:h-96 bg-stone-100 rounded-lg shadow-[0px_0px_0px_1px_rgba(14,36,51,0.05)] overflow-hidden text-left cursor-pointer block w-full"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(17,24,39,0) 35%, rgba(17,24,39,0.45) 65%, rgba(17,24,39,0.92) 100%)',
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 px-6 py-6 flex flex-col gap-1.5">
                  <p className="text-white/75 text-xs font-medium font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-widest">
                    {item.eyebrow}
                  </p>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="text-white text-2xl font-medium font-['Cormorant_Garamond'] leading-8">
                      {item.title}
                    </h3>
                    <span className="w-8 h-8 bg-white/20 backdrop-blur-xs rounded-full group-hover:bg-white group-hover:text-sky-950 text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pillai Academy Courses */}
      <section id="courses" className="bg-sacred-light py-14 sm:py-20 border-b border-stone-200">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-14 flex flex-col gap-10">
          <div className="pb-8 border-b border-neutral-200 flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-yellow-700 text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-widest">
                FEATURED CURRICULUM
              </p>
              <h2 className="text-gray-900 text-4xl sm:text-5xl font-normal font-['Instrument_Serif'] leading-tight">
                Pillai Academy Courses
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous courses"
                onClick={() => setCoursePage((p) => (p - 1 + totalPages) % totalPages)}
                className={`w-11 h-11 bg-white rounded-full outline outline-1 outline-offset-[-1px] outline-sky-950 text-sky-950 flex items-center justify-center transition-opacity cursor-pointer ${
                  coursePage === 0 ? 'opacity-40 hover:opacity-100' : 'opacity-100'
                }`}
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next courses"
                onClick={() => setCoursePage((p) => (p + 1) % totalPages)}
                className="w-11 h-11 bg-sky-950 hover:bg-slate-900 rounded-full outline outline-1 outline-offset-[-1px] outline-sky-950 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {visibleCourses.map((course) => (
              <article
                key={course.id}
                className="bg-white rounded-tl-3xl rounded-br-3xl shadow-[0px_4px_20px_0px_rgba(18,38,45,0.04)] outline outline-1 outline-offset-[-1px] outline-stone-200 flex flex-col sm:flex-row overflow-hidden"
              >
                <div className="sm:w-56 md:w-64 h-60 sm:h-auto bg-stone-200 shrink-0 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sky-950 text-xs font-semibold font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-wider">
                        {course.eyebrow}
                      </span>
                      <span className="px-2.5 py-1 bg-stone-100 rounded-full outline outline-1 outline-offset-[-1px] outline-stone-200 text-gray-600 text-xs font-medium font-['Plus_Jakarta_Sans'] leading-4 whitespace-nowrap">
                        {course.badge}
                      </span>
                    </div>

                    <h3 className="text-gray-900 text-2xl font-normal font-['Instrument_Serif'] leading-8">
                      {course.title}
                    </h3>

                    <p className="text-gray-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-6">
                      {course.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-neutral-200">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="px-4 py-2 bg-sky-950 hover:bg-slate-900 rounded-full inline-flex items-center gap-2 text-white text-xs font-medium font-['Plus_Jakarta_Sans'] leading-5 tracking-tight transition-colors cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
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
