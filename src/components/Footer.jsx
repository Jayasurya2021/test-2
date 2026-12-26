import { FOOTER_COLUMNS } from '../data/siteData'
import { BrandLogo } from './BrandLogo'
import { Reveal } from './Reveal'

export function Footer() {
  return (
    <footer id="footer" className="bg-sky-950 text-white pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col gap-8">
        <Reveal>
          <div className="pb-10 border-b border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 flex flex-col gap-4">
              <BrandLogo />
              <p className="max-w-xs text-slate-300 text-xs leading-relaxed">
                The Pillai Center for MindScience is an educational institution geared
                toward enhancing human intelligence and positively transforming every
                aspect of life.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.heading} className="flex flex-col items-start gap-2.5">
                  <h3 className="pb-1.5 border-b border-white/25 text-white text-[11px] font-bold uppercase tracking-[0.18em]">
                    {col.heading}
                  </h3>
                  <ul className="space-y-2.5 mt-1">
                    {col.links.map((label) => (
                      <li key={label}>
                        <a
                          href="#top"
                          className="text-slate-300 hover:text-white text-xs transition-colors"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300/90">
          <p className="text-center md:text-left">
            This site uses 128-Bit SSL encryption. &copy; 2002 – 2026 Pillai Center, LP.
            All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
            <a href="#top" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Disclaimer
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Return &amp; Refund Policy
            </a>
            <a href="#top" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
