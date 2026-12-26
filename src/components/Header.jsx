import { Fragment, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X, ShoppingBag } from 'lucide-react'
import { NAV_ITEMS } from '../data/siteData'
import { BrandLogo } from './BrandLogo'

const SOCIAL_LINKS = [
  {
    name: 'YouTube',
    path: 'M10 15l5.19-3L10 9v6zm11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z',
  },
  {
    name: 'Instagram',
    path: 'M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3zm0 2A2.5 2.5 0 0 0 5 7.5v9A2.5 2.5 0 0 0 7.5 19h9a2.5 2.5 0 0 0 2.5-2.5v-9A2.5 2.5 0 0 0 16.5 5h-9zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.8-2.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z',
  },
  {
    name: 'Facebook',
    path: 'M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.2-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.4V21h3.1z',
  },
  {
    name: 'X',
    path: 'M18.24 4h2.9l-6.33 7.24L22.25 20h-5.82l-4.56-5.96L6.66 20H3.75l6.77-7.74L3.38 4h5.97l4.12 5.45L18.24 4zm-1.02 14.37h1.61L8.49 5.54H6.76l10.46 12.83z',
  },
  {
    name: 'Podcast',
    path: 'M12 4a8 8 0 0 0-5.66 13.66l1.42-1.42a6 6 0 1 1 8.48 0l1.42 1.42A8 8 0 0 0 12 4zm0 4a4 4 0 0 0-2.83 6.83l1.42-1.42a2 2 0 1 1 2.82 0l1.42 1.42A4 4 0 0 0 12 8zm-1 5.5v6.5h2v-6.5h-2z',
  },
  {
    name: 'LinkedIn',
    path: 'M6.5 8.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM5 10h3v9H5v-9zm5 0h2.8v1.3h.1c.4-.8 1.4-1.5 2.9-1.5 3.1 0 3.7 2 3.7 4.7V19h-3v-4c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.1V19H10v-9z',
  },
]

export function Header({ cartCount, onOpenAuthModal }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const closeTimerRef = useRef(null)

  const handleMouseEnter = (label) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
    setOpenDropdown(label)
  }

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 120)
  }

  const activeItem = NAV_ITEMS.find((i) => i.label === openDropdown && i.hasDropdown)

  return (
    <header
      id="top"
      className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md text-white border-b border-white/10 shadow-md"
    >
      {/* Top Utility Row */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Left: Academy Pill + 6 Social Circles */}
          <div className="flex items-center gap-3.5">
            <a
              href="#courses"
              className="bg-white text-sky-950 hover:bg-slate-100 hover:-translate-y-0.5 transition-all text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] px-3.5 py-1.5 rounded-full whitespace-nowrap shadow-xs"
            >
              PILLAI CENTER ACADEMY
            </a>

            <div className="hidden xl:flex items-center gap-1.5">
              {SOCIAL_LINKS.map(({ name, path }) => (
                <a
                  key={name}
                  href="#footer"
                  aria-label={name}
                  className="w-6 h-6 bg-white/5 rounded-full border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/15 hover:scale-110 transition-all"
                >
                  <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Center: Brand Logo */}
          <div className="hidden md:flex justify-center">
            <BrandLogo />
          </div>
          <div className="flex md:hidden">
            <BrandLogo compact />
          </div>

          {/* Right: Register, Login, Cart + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onOpenAuthModal('Register')}
              className="hidden sm:inline-block px-3 py-1.5 rounded-full text-slate-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => onOpenAuthModal('Login')}
              className="hidden sm:inline-block bg-white text-slate-900 hover:bg-slate-100 hover:-translate-y-0.5 transition-all text-[11px] font-bold uppercase tracking-[0.12em] px-4 py-1.5 rounded-full cursor-pointer shadow-xs"
            >
              LOGIN
            </button>

            <a
              href="#courses"
              aria-label="Shopping cart"
              className="relative w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white hover:border-white/60 hover:bg-white/5 transition-all"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-cyan-400 text-slate-900 text-[9px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-md text-slate-200 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Desktop Navigation Row + White Hover Mega-Card */}
      <nav
        aria-label="Main navigation"
        className="hidden lg:block relative bg-[#071628]"
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-7xl mx-auto px-6 h-11 flex items-center justify-center gap-6 xl:gap-8">
          {NAV_ITEMS.map((item, idx) => {
            const isOpen = openDropdown === item.label
            return (
              <Fragment key={item.label}>
                {idx > 0 && <div className="w-px h-3 bg-white/10" aria-hidden="true" />}
                {item.hasDropdown ? (
                  <button
                    type="button"
                    onMouseEnter={() => handleMouseEnter(item.label)}
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                    }
                    aria-expanded={isOpen}
                    className={`relative inline-flex items-center gap-1.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                      isOpen ? 'text-cyan-300' : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cyan-300' : 'opacity-65'
                      }`}
                    />
                    {isOpen && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-cyan-400 rounded-full" />
                    )}
                  </button>
                ) : (
                  <a
                    href={item.href}
                    onMouseEnter={() => setOpenDropdown(null)}
                    className="inline-flex items-center py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-200 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                )}
              </Fragment>
            )
          })}
        </div>

        {/* Full-Width Centered White Hover Card */}
        {activeItem && (
          <div
            onMouseEnter={() => handleMouseEnter(activeItem.label)}
            className="absolute inset-x-0 top-full pt-2.5 z-50 px-6"
          >
            <div className="animate-menu-card max-w-4xl mx-auto bg-white text-slate-900 rounded-2xl shadow-[0_26px_70px_rgba(4,19,34,0.28)] border border-slate-200/90 overflow-hidden">
              <div className="grid grid-cols-12">
                {/* Left White Feature Panel */}
                <div className="col-span-5 bg-slate-50/90 border-r border-slate-100 p-6 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-900/75">
                      {activeItem.eyebrow}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-sky-950 mt-1.5 leading-snug">
                      {activeItem.heading}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-2">
                      {activeItem.description}
                    </p>
                  </div>

                  {/* Highlight Card inside White Mega Menu */}
                  <a
                    href={activeItem.featured.href}
                    onClick={() => setOpenDropdown(null)}
                    className="group/feat bg-white rounded-xl p-2.5 border border-slate-200/90 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-3.5"
                  >
                    <img
                      src={activeItem.featured.image}
                      alt={activeItem.featured.title}
                      className="w-16 h-16 rounded-lg object-cover shrink-0 transition-transform duration-300 group-hover/feat:scale-105"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base font-semibold text-sky-950 truncate">
                        {activeItem.featured.title}
                      </p>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">
                        {activeItem.featured.subtitle}
                      </p>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-sky-950 text-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/feat:translate-x-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </a>
                </div>

                {/* Right Links Grid */}
                <div className="col-span-7 p-6 flex flex-col justify-center">
                  <div className="grid grid-cols-1 gap-1.5">
                    {activeItem.items.map((sub) => (
                      <a
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setOpenDropdown(null)}
                        className="group/link flex items-center justify-between gap-4 px-4 py-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200/70 transition-all"
                      >
                        <div>
                          <p className="text-sm font-semibold text-slate-900 group-hover/link:text-sky-950 transition-colors">
                            {sub.label}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {sub.desc}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 group-hover/link:text-sky-950 group-hover/link:translate-x-1 transition-all shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-slate-900 border-t border-slate-200 px-5 py-5 space-y-2 shadow-xl animate-menu-card">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-slate-100 pb-2">
              {item.hasDropdown ? (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                    }
                    className="w-full flex items-center justify-between py-2 text-xs font-bold uppercase tracking-wider text-sky-950"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openDropdown === item.label && (
                    <div className="pl-2 pb-2 space-y-1.5 animate-menu-card">
                      {item.items.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 bg-slate-50 hover:bg-slate-100 transition-colors"
                        >
                          <span className="block text-xs font-semibold text-slate-900">
                            {sub.label}
                          </span>
                          <span className="block text-[11px] text-slate-500">
                            {sub.desc}
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-xs font-bold uppercase tracking-wider text-sky-950"
                >
                  {item.label}
                </a>
              )}
            </div>
          ))}

          <div className="pt-3 flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenAuthModal('Register')
              }}
              className="flex-1 py-2.5 text-xs font-semibold border border-slate-300 rounded-full text-slate-800"
            >
              Register
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenAuthModal('Login')
              }}
              className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wide bg-sky-950 text-white rounded-full"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
