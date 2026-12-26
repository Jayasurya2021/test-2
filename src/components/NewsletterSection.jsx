import { useState } from 'react'
import { Check } from 'lucide-react'
import { IMAGES } from '../data/siteData'
import { Reveal } from './Reveal'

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
    <section id="newsletter" className="relative py-16 sm:py-24 overflow-hidden bg-white">
      <img
        src={IMAGES.newsletterMountains}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <Reveal direction="scale" className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
        <div className="px-6 sm:px-12 py-10 sm:py-12 bg-white/75 backdrop-blur-md border border-white/80 rounded-xl shadow-[0_20px_56px_rgba(7,30,52,0.12)] flex flex-col items-center gap-4 text-center">
          <p className="text-slate-600 text-[11px] font-bold uppercase tracking-[0.22em]">
            DAILY &amp; WEEKLY INSIGHTS
          </p>

          <h2 className="text-sky-950 text-4xl sm:text-5xl font-medium font-serif leading-[1.08] tracking-[-0.015em]">
            Stay Connected Your Way
          </h2>

          <p className="max-w-md text-slate-600 text-sm leading-relaxed">
            Subscribe to receive Dr. Pillai&apos;s updates by email. Be the first to
            know about teachings, powertimes, and upcoming events.
          </p>

          <div className="w-full max-w-lg flex flex-col gap-3.5 mt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              <button
                type="button"
                onClick={() => setFrequency('full')}
                className={`p-4 bg-sky-950 rounded-lg border border-stone-200/40 flex items-center gap-3 transition-all cursor-pointer ${
                  frequency === 'full'
                    ? 'opacity-100 ring-2 ring-sky-950/20 -translate-y-0.5 shadow-md'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center shrink-0">
                  {frequency === 'full' && <span className="w-1.5 h-1.5 bg-sky-950 rounded-full" />}
                </span>
                <span>
                  <span className="block text-white text-sm font-semibold leading-tight">
                    Full Newsletter
                  </span>
                  <span className="block text-slate-200 text-xs mt-0.5">
                    3 to 4 emails / week
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setFrequency('weekly')}
                className={`p-4 bg-sky-950 rounded-lg border border-stone-200/40 flex items-center gap-3 transition-all cursor-pointer ${
                  frequency === 'weekly'
                    ? 'opacity-100 ring-2 ring-sky-950/20 -translate-y-0.5 shadow-md'
                    : 'opacity-80 hover:opacity-100'
                }`}
              >
                <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center shrink-0">
                  {frequency === 'weekly' && <span className="w-1.5 h-1.5 bg-sky-950 rounded-full" />}
                </span>
                <span>
                  <span className="block text-white text-sm font-semibold leading-tight">
                    Weekly Wisdom
                  </span>
                  <span className="block text-slate-200 text-xs mt-0.5">
                    1 email / week
                  </span>
                </span>
              </button>
            </div>

            {submitted ? (
              <div className="bg-sky-950 text-white rounded-lg py-3.5 px-5 text-sm flex items-center justify-center gap-2 animate-menu-card">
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
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  className="flex-1 px-4 py-3 bg-white rounded-lg border border-stone-200 text-sky-950 text-sm placeholder:text-slate-400 focus:outline-none focus:border-sky-950 transition-colors"
                />
                <button
                  type="submit"
                  className="px-7 py-3 bg-sky-950 hover:bg-slate-900 rounded-lg text-white text-xs font-bold uppercase tracking-[0.12em] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shadow-sm"
                >
                  Subscribe Now
                </button>
              </form>
            )}

            <p className="text-center text-slate-600 text-xs mt-1">
              *You can update your preferences anytime.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
