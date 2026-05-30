function PageHero({ label, title, subtitle, children }) {
  return (
    <section className="relative overflow-hidden border-b border-brand-border hero-pattern">
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-brand-green/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-brand-green-dark/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 text-center md:py-22">
        {label && (
          <span className="mb-4 inline-block rounded-full border border-brand-green/30 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-green-dark shadow-sm">
            {label}
          </span>
        )}
        <h1 className="text-3xl font-bold tracking-tight text-brand-charcoal sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-brand-green to-brand-green-dark" />
        {subtitle && (
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}

export default PageHero
