import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BLOG_POSTS, TESTIMONIALS } from '../data/siteData'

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
      <section id="blog" className="bg-sacred-dark text-white py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10">
          <div className="pb-6 border-b-[0.5px] border-stone-200/40 flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-1">
              <p className="text-white text-sm sm:text-base font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
                EDITORIAL JOURNAL
              </p>
              <h2 className="text-white text-4xl sm:text-5xl font-medium font-['Cormorant_Garamond'] leading-[1.08]">
                Latest Blog Posts
              </h2>
            </div>

            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault()
                onSelectPost(BLOG_POSTS[0])
              }}
              className="inline-flex items-center gap-1.5 text-white hover:text-cyan-200 text-sm sm:text-base font-medium font-['DM_Sans'] leading-5 tracking-wide transition-colors"
            >
              <span>See the Blog</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                className="p-3 bg-white rounded-3xl outline outline-1 outline-offset-[-1px] outline-neutral-900/10 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-44 bg-stone-200 rounded-2xl overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-0 bottom-0 pl-3 pr-2.5 pt-2 pb-1 bg-white rounded-tl-2xl text-sky-950 text-[10px] font-bold font-['Plus_Jakarta_Sans'] uppercase leading-4 tracking-wider">
                      {post.meta}
                    </span>
                  </div>

                  <div className="px-2 pt-3.5 flex flex-col gap-1.5">
                    <h3 className="text-neutral-900 text-2xl font-normal font-['Instrument_Serif'] leading-7">
                      {post.title}
                    </h3>
                    <p className="text-stone-600 text-sm sm:text-base font-normal font-['Plus_Jakarta_Sans'] leading-5">
                      {post.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <div className="px-2 pt-3.5 border-t border-gray-200 flex justify-between items-center">
                    <button
                      type="button"
                      onClick={() => onSelectPost(post)}
                      className="text-neutral-900 hover:text-sky-950 text-sm sm:text-base font-semibold font-['Plus_Jakarta_Sans'] leading-4 cursor-pointer"
                    >
                      Learn More
                    </button>
                    <button
                      type="button"
                      aria-label={`Read ${post.title}`}
                      onClick={() => onSelectPost(post)}
                      className="w-7 h-7 bg-sky-950 hover:bg-slate-900 rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What People Are Saying About Pillai Center */}
      <section id="testimonials" className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 overflow-hidden">
        {/* Split dark-to-light sacred pattern matching screenshot */}
        <div className="absolute inset-x-0 top-0 h-[54%] bg-sacred-dark" />
        <div className="absolute inset-x-0 bottom-0 h-[48%] bg-sacred-light" />
        <div
          className="absolute inset-x-0 top-[26%] h-[32%] pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,34,58,0) 0%, rgba(244,247,250,0.85) 68%, rgba(255,255,255,1) 100%)',
          }}
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-6 sm:px-8 flex flex-col items-center gap-6">
          <p className="text-center text-white text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
            STUDENT EXPERIENCES
          </p>

          <h2 className="text-center text-white text-3xl sm:text-5xl font-medium font-['Cormorant_Garamond'] leading-[1.08]">
            What People Are Saying About Pillai Center
          </h2>

          <div className="w-12 h-px bg-stone-400" aria-hidden="true" />

          {/* Diagonal Asymmetric Rounded Card */}
          <div className="w-full px-6 sm:px-12 lg:px-20 py-12 sm:py-16 lg:py-20 bg-white rounded-tl-[35px] rounded-br-[35px] border-l border-r border-t border-b-[5px] border-zinc-100 shadow-[0_20px_56px_rgba(7,30,52,0.12)] mt-2">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
              {/* Member Column */}
              <div className="md:col-span-4 flex flex-col items-start gap-4">
                <p className="text-slate-700 text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-widest">
                  MEMBER VOICES
                </p>

                <div className="w-24 h-24 bg-stone-200 outline outline-1 outline-offset-[-1px] outline-stone-200 overflow-hidden">
                  <img
                    src={activeTestimonial.avatar}
                    alt={activeTestimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <p className="text-sky-950 text-base font-medium font-['DM_Sans'] leading-6">
                    {activeTestimonial.name}
                  </p>
                  <p className="text-slate-700 text-xs font-normal font-['DM_Sans'] leading-5 tracking-tight">
                    {activeTestimonial.role}
                  </p>
                </div>
              </div>

              {/* Quote Column */}
              <div className="md:col-span-8 flex flex-col gap-6">
                <blockquote className="text-sky-950 text-2xl sm:text-3xl lg:text-4xl font-medium italic font-['Cormorant_Garamond'] leading-snug lg:leading-10">
                  {activeTestimonial.quote}
                </blockquote>

                <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
                  <span className="text-slate-700 text-xs font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
                    {String(testimonialIndex + 1).padStart(2, '0')} /{' '}
                    {String(total).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={prevTestimonial}
                      className="w-11 h-11 bg-white outline outline-1 outline-offset-[-1px] outline-stone-200 hover:outline-sky-950 text-sky-950 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={nextTestimonial}
                      className="w-11 h-11 bg-white outline outline-1 outline-offset-[-1px] outline-stone-200 hover:outline-sky-950 text-sky-950 flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
