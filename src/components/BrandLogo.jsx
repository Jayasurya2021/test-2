export function BrandLogo({ compact = false }) {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-2.5 group focus:outline-none"
      aria-label="Pillai Center Mind Science"
    >
      {/* Glowing cyan-blue profile / mind-science emblem matching the reference */}
      <span className="relative flex items-center justify-center w-9 h-9 shrink-0">
        <span className="absolute inset-0 rounded-full bg-cyan-400/20 blur-md group-hover:bg-cyan-400/35 transition-colors" />
        <svg
          viewBox="0 0 40 40"
          className="relative w-8 h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="mindGlow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#67e8f9" />
              <stop offset="55%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0369a1" />
            </radialGradient>
          </defs>
          <circle cx="20" cy="20" r="17" stroke="#38bdf8" strokeOpacity="0.35" strokeWidth="1" />
          <path
            d="M19.5 7.5C13.8 7.5 9.5 11.7 9.5 17.2C9.5 20.5 11.1 23.2 13.1 25.1C14.1 26.1 14.6 27.2 14.6 28.8V31.5H23.6V27.6C25.9 26.4 27.5 25.3 28.2 23.9C28.8 22.8 28.6 21.8 29.7 20.6C30.4 19.9 30.8 19.3 30.2 18.7C29.4 17.9 28.9 17.1 28.8 16.1C28.6 11.1 24.7 7.5 19.5 7.5Z"
            fill="url(#mindGlow)"
            fillOpacity="0.92"
          />
          {/* Subtle neural / meridian nodes */}
          <circle cx="17.5" cy="14.5" r="1.4" fill="#e0f2fe" />
          <circle cx="22.5" cy="15" r="1.2" fill="#e0f2fe" />
          <circle cx="19.8" cy="19" r="1.3" fill="#e0f2fe" />
          <path
            d="M17.5 14.5L22.5 15M17.5 14.5L19.8 19M22.5 15L19.8 19"
            stroke="#e0f2fe"
            strokeWidth="0.9"
            strokeOpacity="0.8"
          />
        </svg>
      </span>

      <div className="flex flex-col leading-none text-left">
        <div className="flex items-baseline gap-1">
          <span
            className={`font-sans font-light tracking-tight text-white ${
              compact ? 'text-lg' : 'text-xl md:text-[22px]'
            }`}
          >
            Pillai
          </span>
          <span
            className={`font-sans font-normal uppercase tracking-[0.14em] text-slate-200 ${
              compact ? 'text-xs' : 'text-xs md:text-sm'
            }`}
          >
            CENTER
          </span>
        </div>
        <span className="text-[8px] md:text-[9px] uppercase tracking-[0.34em] text-cyan-200/75 mt-1">
          MIND SCIENCE
        </span>
      </div>
    </a>
  )
}
