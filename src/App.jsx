import { useState } from 'react'
import { Check, Play, X } from 'lucide-react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MissionQuoteCategories } from './components/MissionQuoteCategories'
import { VideosAndEvents } from './components/VideosAndEvents'
import { MeditationsAndCourses } from './components/MeditationsAndCourses'
import { NewsletterSection } from './components/NewsletterSection'
import { BlogAndTestimonials } from './components/BlogAndTestimonials'
import { Footer } from './components/Footer'

export default function App() {
  const [cartCount, setCartCount] = useState(0)
  const [modalState, setModalState] = useState(null)
  const [eventRegistered, setEventRegistered] = useState(false)

  const closeModal = () => {
    setModalState(null)
    setEventRegistered(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1e293b]">
      <Header
        cartCount={cartCount}
        onOpenAuthModal={(mode) => setModalState({ type: 'auth', mode })}
      />

      <main className="flex-1">
        <Hero onOpenOverview={(slide) => setModalState({ type: 'overview', slide })} />

        <MissionQuoteCategories />

        <VideosAndEvents
          onSelectVideo={(video) => setModalState({ type: 'video', video })}
          onRegisterEvent={(ev) => setModalState({ type: 'event', ev })}
        />

        <MeditationsAndCourses
          onSelectMeditation={(item) => setModalState({ type: 'meditation', item })}
          onSelectCourse={(course) => setModalState({ type: 'course', course })}
        />

        <NewsletterSection />

        <BlogAndTestimonials
          onSelectPost={(post) => setModalState({ type: 'blog', post })}
        />
      </main>

      <Footer />

      {/* Clean Interactive Preview Modal */}
      {modalState && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-modal-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#051627] text-white">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-200">
                {modalState.type === 'video' && `${modalState.video.category} · ${modalState.video.duration}`}
                {modalState.type === 'event' && 'FREE WEBINAR REGISTRATION'}
                {modalState.type === 'course' && modalState.course.eyebrow}
                {modalState.type === 'meditation' && modalState.item.eyebrow}
                {modalState.type === 'blog' && modalState.post.meta}
                {modalState.type === 'overview' && modalState.slide.eyebrow}
                {modalState.type === 'auth' && `PILLAI CENTER ${modalState.mode.toUpperCase()}`}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {modalState.type === 'video' && (
                <>
                  <div className="relative rounded-lg overflow-hidden aspect-video mb-4 bg-slate-900">
                    <img
                      src={modalState.video.image}
                      alt={modalState.video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="w-14 h-14 rounded-full bg-white text-[#061c30] flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl text-[#0b1f33] mb-2">
                    {modalState.video.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {modalState.video.summary}
                  </p>
                </>
              )}

              {modalState.type === 'overview' && (
                <>
                  <img
                    src={modalState.slide.image}
                    alt={modalState.slide.titleLine1}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-serif text-2xl text-[#0b1f33] mb-2">
                    {modalState.slide.titleLine1} {modalState.slide.titleLine2}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {modalState.slide.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartCount((c) => c + 1)
                      closeModal()
                    }}
                    className="w-full bg-[#061c30] hover:bg-[#0d2e4d] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full cursor-pointer"
                  >
                    Enroll in Program
                  </button>
                </>
              )}

              {modalState.type === 'course' && (
                <>
                  <div className="flex gap-4 items-start mb-4">
                    <img
                      src={modalState.course.image}
                      alt={modalState.course.title}
                      className="w-24 h-24 rounded-lg object-cover shrink-0"
                    />
                    <div>
                      <span className="inline-block text-[10px] border border-slate-200 rounded-full px-2.5 py-0.5 text-slate-500 mb-1.5">
                        {modalState.course.badge}
                      </span>
                      <h3 className="font-serif text-2xl text-[#0b1f33] leading-snug">
                        {modalState.course.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {modalState.course.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartCount((c) => c + 1)
                      closeModal()
                    }}
                    className="w-full bg-[#061c30] hover:bg-[#0d2e4d] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full cursor-pointer"
                  >
                    Add Course to Bag
                  </button>
                </>
              )}

              {modalState.type === 'meditation' && (
                <>
                  <img
                    src={modalState.item.image}
                    alt={modalState.item.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-serif text-2xl text-[#0b1f33] mb-2">
                    {modalState.item.title} Meditation
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    Complimentary guided audio meditation and sacred sound practice
                    designed by Dr. Pillai for {modalState.item.title.toLowerCase()}.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full bg-[#061c30] hover:bg-[#0d2e4d] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full cursor-pointer"
                  >
                    Start Guided Audio
                  </button>
                </>
              )}

              {modalState.type === 'blog' && (
                <>
                  <img
                    src={modalState.post.image}
                    alt={modalState.post.title}
                    className="w-full h-44 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-serif text-2xl text-[#0b1f33] mb-2">
                    {modalState.post.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {modalState.post.description} Read Dr. Pillai&apos;s complete insights
                    on conscious time mastery, sound meditation, and daily spiritual discipline.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="w-full bg-[#061c30] hover:bg-[#0d2e4d] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full cursor-pointer"
                  >
                    Done Reading
                  </button>
                </>
              )}

              {modalState.type === 'event' && (
                <>
                  <img
                    src={modalState.ev.image}
                    alt={modalState.ev.title}
                    className="w-full h-44 object-cover rounded-lg mb-4"
                  />
                  <h3 className="font-serif text-2xl text-[#0b1f33] mb-1">
                    {modalState.ev.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-3">{modalState.ev.date}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {modalState.ev.description}
                  </p>

                  {eventRegistered ? (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg p-3.5 text-xs flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>You&apos;re registered! Check your inbox for the webinar link.</span>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault()
                        setEventRegistered(true)
                      }}
                      className="space-y-3"
                    >
                      <input
                        type="email"
                        required
                        placeholder="Enter your email for free access"
                        className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#061c30]"
                      />
                      <button
                        type="submit"
                        className="w-full bg-[#061c30] hover:bg-[#0d2e4d] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full cursor-pointer"
                      >
                        Confirm Free Registration
                      </button>
                    </form>
                  )}
                </>
              )}

              {modalState.type === 'auth' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    closeModal()
                  }}
                  className="space-y-3.5"
                >
                  <h3 className="font-serif text-2xl text-[#0b1f33]">
                    {modalState.mode === 'Login'
                      ? 'Welcome Back to Pillai Center'
                      : 'Create Your Pillai Center Account'}
                  </h3>
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#061c30]"
                  />
                  <input
                    type="password"
                    required
                    placeholder="Password"
                    className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#061c30]"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#061c30] hover:bg-[#0d2e4d] text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full cursor-pointer"
                  >
                    {modalState.mode}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
