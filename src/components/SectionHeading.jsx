function SectionHeading({ label, title, subtitle, align = 'center' }) {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center'

  return (
    <div className={`mb-12 flex flex-col ${alignClass}`}>
      {label && (
        <span className="mb-3 inline-block rounded-full bg-brand-green/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-green-dark">
          {label}
        </span>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-brand-charcoal sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      <div className={`mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-green to-brand-green-dark ${align === 'left' ? '' : 'mx-auto'}`} />
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-brand-muted ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
