import { useEffect, useRef, useState } from 'react'
import { stats, trustFeatures } from '../data/siteData'

const icons = {
  shield: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016m-7.5 0a11.959 11.959 0 00-4.118 0" />
    </svg>
  ),
  flask: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
    </svg>
  ),
  globe: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
    </svg>
  ),
  leaf: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v9.348a3.375 3.375 0 01-1.035 2.438l-4.5 4.5a3.375 3.375 0 01-4.772-4.772l4.5-4.5A3.375 3.375 0 0112.75 3.03zm6.364 3.364a9 9 0 11-12.728 0" />
    </svg>
  ),
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return reduced
}

function parseStatValue(value) {
  const match = value.match(/^(\d+)(.*)$/)
  if (!match) return { number: 0, suffix: value }
  return { number: Number(match[1]), suffix: match[2] || '' }
}

function OdometerDigit({ target, active, delay }) {
  return (
    <span className="stat-odometer-slot" aria-hidden="true">
      <span
        className="stat-odometer-track"
        style={{
          transform: active ? `translateY(-${target * 10}%)` : 'translateY(0)',
          transitionDelay: `${delay}ms`,
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="stat-odometer-num">
            {n}
          </span>
        ))}
      </span>
    </span>
  )
}

function OdometerCounter({ value, active, index, label }) {
  const reducedMotion = usePrefersReducedMotion()
  const { number, suffix } = parseStatValue(value)
  const digits = String(number).split('')
  const baseDelay = index * 180

  if (reducedMotion) {
    return (
      <span className="tabular-nums" aria-label={`${number}${suffix} ${label}`}>
        {number}
        {suffix}
      </span>
    )
  }

  return (
    <div className="flex items-baseline" aria-label={`${number}${suffix} ${label}`}>
      <span className="inline-flex items-baseline">
        {digits.map((digit, i) => (
          <OdometerDigit
            key={`${index}-${i}`}
            target={Number(digit)}
            active={active}
            delay={baseDelay + i * 120}
          />
        ))}
      </span>
      {suffix ? (
        <span
          className={`stat-odometer-suffix ${active ? 'is-active' : ''}`}
          style={{ transitionDelay: `${baseDelay + digits.length * 120 + 500}ms` }}
        >
          {suffix}
        </span>
      ) : null}
    </div>
  )
}

function StatCard({ item, index, visible }) {
  const progressDelay = index * 180 + 800

  return (
    <div
      className={`stat-card stat-item-in group ${visible ? 'is-visible' : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className="relative z-10">
        <p className="stat-odometer-value text-brand-green">
          <OdometerCounter value={item.value} active={visible} index={index} label={item.label} />
        </p>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-sm">
          {item.label}
        </p>
      </div>

      <div
        className={`stat-progress-bar ${visible ? 'is-active' : ''}`}
        style={{ transitionDelay: `${progressDelay}ms` }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-brand-green/20 blur-2xl transition-opacity duration-700 group-hover:opacity-100 opacity-0" />
    </div>
  )
}

function HeroTrustStats() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative z-20 -mt-1">
      <div className="border-b border-brand-border bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.04)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-px bg-brand-border sm:grid-cols-2 lg:grid-cols-4">
            {trustFeatures.map((item, index) => (
              <div
                key={item.id}
                className="trust-item-in flex items-center gap-4 bg-white px-4 py-7 sm:px-6 sm:py-8 lg:px-8"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-brand-green/35 bg-brand-green/5 text-brand-green-dark transition hover:scale-110 hover:border-brand-green">
                  {icons[item.icon]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-brand-charcoal sm:text-base">{item.title}</p>
                  <p className="text-xs text-brand-muted sm:text-sm">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stats-section relative overflow-hidden">
        <div className="stats-section-grid absolute inset-0 opacity-[0.07]" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-dark via-[#1a3d18] to-brand-charcoal" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(140,198,63,0.18)_0%,transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,rgba(140,198,63,0.12)_0%,transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="mb-10 max-w-xl pl-1 sm:pl-2">
            <p className={`stats-label-in text-xs font-bold uppercase tracking-[0.25em] text-brand-green ${visible ? 'is-visible' : ''}`}>
              Our Impact
            </p>
            <h2 className={`stats-title-in mt-2 text-2xl font-extrabold text-white sm:text-3xl ${visible ? 'is-visible' : ''}`}>
              Numbers that speak for excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {stats.map((item, index) => (
              <StatCard key={item.label} item={item} index={index} visible={visible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroTrustStats
