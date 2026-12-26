import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BLOG_POSTS, TESTIMONIALS } from '../data/siteData'
import { Reveal } from './Reveal'

export function BlogAndTestimonials({ onSelectPost }) {
  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const activeTestimonial = TESTIMONIALS[testimonialIndex]
  const total = TESTIMONIALS.length

  const prevTestimonial = () =>
    setTestimonialIndex((i) => (i - 1 + total) % total)
  const nextTestimonial = () =>
    setTestimonialIndex((i) => (i + 1) % total)

  return (
    <>
      {/* Latest Blog Posts (Dark Sacred Pattern) */}
      <section id="blog" className="bg-sacred-dark text-white py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <Reveal className="pb-6 border-b border-white/15 flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-1.5">
              <p className="text-slate-300 text-[11px] font-semibold uppercase tracking-[0.22em]">
                EDITORIAL JOURNAL
              </p>
              <h2 className="text-white text-4xl sm:text-5xl font-medium font-serif leading-[1.08] tracking-[-0.015em]">
                Latest Blog Posts
              </h2>
            </div>

            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault()
                onSelectPost(BLOG_POSTS[0])
              }}
              className="group inline-flex items-center gap-2 text-white hover:text-cyan-200 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
            >
              <span>See the Blog</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BLOG_POSTS.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 85}>
                <article className="group p-3.5 bg-white rounded-3xl border border-slate-900/10 shadow-lg hover:shadow-2xl hover:-translate-y-1.5 flex flex-col justify-between h-full transition-all duration-300">
                  <div>
                    <div className="relative h-44 bg-stone-200 rounded-2xl overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="absolute right-0 bottom-0 pl-3 pr-2.5 pt-1.5 pb-1 bg-white rounded-tl-2xl text-sky-950 text-[10px] font-bold uppercase tracking-[0.14em]">
                        {post.meta}
                      </span>
                    </div>

                    <div className="px-2 pt-4 flex flex-col gap-1.5">
                      <h3 className="text-slate-900 text-[22px] font-medium font-serif leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                        {post.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4">
                    <div className="px-2 pt-3.5 border-t border-slate-100 flex justify-between items-center">
                      <button
                        type="button"
                        onClick={() => onSelectPost(post)}
                        className="text-slate-900 hover:text-sky-950 text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                      >
                        Learn More
                      </button>
                      <button
                        type="button"
                        aria-label={`Read ${post.title}`}
                        onClick={() => onSelectPost(post)}
                        className="w-7 h-7 bg-sky-950 group-hover:bg-slate-900 rounded-full flex items-center justify-center text-white transition-transform duration-200 group-hover:translate-x-0.5 cursor-pointer"
                      >
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What People Are Saying About Pillai Center */}
      <section id="testimonials" className="relative pt-16 sm:pt-24 pb-20 sm:pb-28 overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-[54%] bg-sacred-dark" />
        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-sacred-light" />
        <div
          className="absolute inset-x-0 top-[26%] h-[32%] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,34,58,0) 0%, rgba(244,247,250,0.85) 68%, rgba(255,255,255,1) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 flex flex-col items-center gap-5">
          <Reveal className="flex flex-col items-center gap-3 text-center">
            <p className="text-slate-200 text-[11px] font-semibold uppercase tracking-[0.24em]">
              STUDENT EXPERIENCES
            </p>

            <h2 className="text-white text-3xl sm:text-5xl font-medium font-serif leading-[1.08] tracking-[-0.015em]">
              What People Are Saying About Pillai Center
            </h2>

            <div className="w-12 h-px bg-stone-400/70 mt-2" aria-hidden="true" />
          </Reveal>

          <Reveal direction="up" delay={120} className="w-full mt-4">
            <div className="w-full px-7 sm:px-12 lg:px-16 py-12 sm:py-16 bg-white rounded-tl-[35px] rounded-br-[35px] border-l border-r border-t border-b-[5px] border-zinc-100 shadow-[0_22px_58px_rgba(7,30,52,0.12)]">
              <div
                key={activeTestimonial.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center animate-hero-in"
              >
                {/* Member Column */}
                <div className="md:col-span-4 flex flex-col items-start gap-3.5">
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.22em]">
                    MEMBER VOICES
                  </p>

                  <div className="w-20 h-20 rounded-md bg-stone-200 border border-stone-200 overflow-hidden shadow-xs">
                    <img
                      src={activeTestimonial.avatar}
                      alt={activeTestimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-sky-950 text-base font-semibold leading-6">
                      {activeTestimonial.name}
                    </p>
                    <p className="text-slate-500 text-xs leading-5">
                      {activeTestimonial.role}
                    </p>
                  </div>
                </div>

                {/* Quote Column */}
                <div className="md:col-span-8 flex flex-col gap-6">
                  <blockquote className="text-sky-950 text-2xl sm:text-3xl lg:text-[34px] font-medium italic font-serif leading-[1.32]">
                    {activeTestimonial.quote}
                  </blockquote>

                  <div className="pt-5 border-t border-stone-200 flex items-center justify-between">
                    <span className="text-slate-500 text-xs font-semibold uppercase tracking-[0.2em]">
                      {String(testimonialIndex + 1).padStart(2, '0')} /{' '}
                      {String(total).padStart(2, '0')}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous testimonial"
                        onClick={prevTestimonial}
                        className="w-10 h-10 bg-white border border-stone-200 hover:border-sky-950 hover:bg-sky-950 hover:text-white text-sky-950 flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next testimonial"
                        onClick={nextTestimonial}
                        className="w-10 h-10 bg-white border border-stone-200 hover:border-sky-950 hover:bg-sky-950 hover:text-white text-sky-950 flex items-center justify-center transition-all cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
