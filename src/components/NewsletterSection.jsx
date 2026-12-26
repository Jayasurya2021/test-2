import { useState } from 'react'
import { Check } from 'lucide-react'
import { IMAGES } from '../data/siteData'

export function NewsletterSection() {
  const [frequency, setFrequency] = useState('full')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
  }

  return (
    <section id="newsletter" className="relative py-12 sm:py-16 lg:py-20 overflow-hidden bg-white">
      <img
        src={IMAGES.newsletterMountains}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8">
        <div className="px-6 sm:px-12 py-8 sm:py-10 bg-zinc-100/60 backdrop-blur-md border border-white/60 shadow-lg flex flex-col items-center gap-5 text-center">
          <p className="text-slate-700 text-sm sm:text-base font-semibold font-['DM_Sans'] uppercase leading-4 tracking-wider">
            DAILY &amp; WEEKLY INSIGHTS
          </p>

          <h2 className="text-sky-950 text-4xl sm:text-5xl font-medium font-['Cormorant_Garamond'] leading-[1.08]">
            Stay Connected Your Way
          </h2>

          <p className="max-w-[540px] text-slate-700 text-sm sm:text-base font-normal font-['DM_Sans'] leading-6">
            Subscribe to receive Dr. Pillai&apos;s updates by email. Be the first to
            know about teachings, powertimes, and upcoming events.
          </p>

          <div className="w-full max-w-[576px] flex flex-col gap-4 mt-1">
            {/* Radio Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <button
                type="button"
                onClick={() => setFrequency('full')}
                className={`p-4 bg-sky-950 outline outline-1 outline-offset-[-1px] outline-stone-200 flex items-center gap-3 transition-opacity cursor-pointer ${
                  frequency === 'full' ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                }`}
              >
                <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center shrink-0">
                  {frequency === 'full' && <span className="w-1.5 h-1.5 bg-sky-950 rounded-full" />}
                </span>
                <span>
                  <span className="block text-white text-base sm:text-lg font-medium font-['DM_Sans'] leading-5 tracking-wide">
                    Full Newsletter
                  </span>
                  <span className="block text-white/90 text-xs sm:text-sm font-normal font-['DM_Sans'] leading-5 tracking-tight">
                    3 to 4 emails / week
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFrequency('weekly')}
                className={`p-4 bg-sky-950 outline outline-1 outline-offset-[-1px] outline-stone-200 flex items-center gap-3 transition-opacity cursor-pointer ${
                  frequency === 'weekly' ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                }`}
              >
                <span className="w-4 h-4 bg-white rounded-full border border-gray-500 flex items-center justify-center shrink-0">
                  {frequency === 'weekly' && <span className="w-1.5 h-1.5 bg-sky-950 rounded-full" />}
                </span>
                <span>
                  <span className="block text-white text-base sm:text-lg font-medium font-['DM_Sans'] leading-5 tracking-wide">
                    Weekly Wisdom
                  </span>
                  <span className="block text-white/90 text-xs sm:text-sm font-normal font-['DM_Sans'] leading-5 tracking-tight">
                    1 email / week
                  </span>
                </span>
              </button>
            </div>

            {submitted ? (
              <div className="bg-sky-950 text-white rounded-xs py-4 px-5 text-sm font-['DM_Sans'] flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-cyan-300" />
                <span>
                  Subscribed to{' '}
                  <strong>
                    {frequency === 'full' ? 'Full Newsletter' : 'Weekly Wisdom'}
                  </strong>
                  . Welcome!
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 px-4 py-3.5 bg-white rounded-xs outline outline-1 outline-offset-[-1px] outline-stone-200 text-sky-950 text-sm sm:text-base font-['DM_Sans'] placeholder:text-gray-400 focus:outline-sky-950"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-sky-950 hover:bg-slate-900 rounded-xs text-white text-sm sm:text-base font-medium font-['DM_Sans'] leading-5 tracking-wide transition-colors cursor-pointer whitespace-nowrap"
                >
                  Subscribe Now
                </button>
              </form>
            )}

            <p className="text-center text-slate-700 text-xs sm:text-sm font-normal font-['DM_Sans'] leading-5 tracking-tight">
              *You can update your preferences anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
