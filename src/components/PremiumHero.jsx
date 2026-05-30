import { Link } from 'react-router-dom'
import heroImage from '../assets/Hero1.png'

const heroParticles = [
  { className: 'left-[8%] top-[22%] h-2 w-2', delay: '0s', duration: '4.5s' },
  { className: 'left-[18%] top-[55%] h-1.5 w-1.5', delay: '1.2s', duration: '5.5s' },
  { className: 'right-[28%] top-[30%] h-2.5 w-2.5', delay: '0.6s', duration: '6s' },
  { className: 'right-[15%] top-[62%] h-1.5 w-1.5', delay: '2s', duration: '4s' },
  { className: 'left-[42%] top-[18%] h-1 w-1', delay: '1.8s', duration: '5s' },
]

function AnimatedWords({ text, baseDelay = 0.2, className = '' }) {
  const words = text.split(' ')
  return words.map((word, index) => (
    <span
      key={`${word}-${index}`}
      className={`hero-word-in ${className}`}
      style={{ animationDelay: `${baseDelay + index * 0.12}s` }}
    >
      {word}
      {index < words.length - 1 ? '\u00A0' : ''}
    </span>
  ))
}

function PremiumHero() {
  return (
    <section className="relative min-h-[90vh] overflow-hidden bg-white lg:min-h-[100vh]">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroImage}
          alt="Accurix industrial hygiene and chemical solutions"
          className="hero-bg-zoom absolute inset-0 h-full w-full object-cover object-right"
        />
      </div>

      {heroParticles.map((particle) => (
        <span
          key={particle.className}
          aria-hidden="true"
          className={`hero-particle pointer-events-none absolute rounded-full bg-brand-green/50 ${particle.className}`}
          style={{ animationDelay: particle.delay, animationDuration: particle.duration }}
        />
      ))}

      <div className="hero-gradient-shift absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.75)_42%,rgba(255,255,255,0.15)_68%,transparent_85%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(255,255,255,0.5)_0%,transparent_28%)]" />

      <div className="relative flex min-h-[calc(90vh-80px)] w-full flex-col justify-center pb-16 pt-8 lg:min-h-[calc(100vh-90px)] lg:pb-20">
        <div className="z-10 max-w-2xl pl-1 pr-4 sm:pl-2 lg:pl-4 xl:pl-6">
          <p className="hero-text-in hero-delay-1 text-xs font-bold uppercase tracking-[0.22em] sm:text-sm">
            <span className="hero-shimmer">Advanced Chemistry. Smarter Future.</span>
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-brand-charcoal sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            <span className="block">
              <AnimatedWords text="Innovating Chemical Solutions" baseDelay={0.22} />
            </span>
            <span className="hero-text-reveal hero-delay-3 mt-1 block">
              <span className="inline-block text-brand-green-dark hero-glow-pulse">
                for Global Industries
              </span>
            </span>
          </h1>

          <div
            className="hero-line-grow hero-line-pulse hero-delay-4 mt-5 h-0.5 w-14 rounded-full bg-brand-green"
            aria-hidden="true"
          />

          <p className="hero-text-up hero-delay-5 mt-6 max-w-xl text-base leading-relaxed text-brand-charcoal/80 sm:text-lg sm:leading-relaxed">
            Delivering high-performance chemical solutions with unmatched quality,
            safety, and innovation to power industries worldwide.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="hero-btn-pop hero-delay-6 inline-flex items-center rounded-lg bg-brand-green px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-green/25 transition hover:scale-105 hover:bg-brand-green-hover"
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="hero-btn-pop hero-delay-6b inline-flex items-center rounded-lg border-2 border-brand-charcoal/20 bg-white/80 px-7 py-3.5 text-sm font-bold text-brand-charcoal backdrop-blur-sm transition hover:scale-105 hover:border-brand-green hover:text-brand-green-dark"
            >
              Get Quote
            </Link>
          </div>
        </div>
      </div>

    </section>
  )
}

export default PremiumHero
