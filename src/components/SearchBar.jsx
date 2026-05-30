function SearchBar({ value, onChange, onSubmit, placeholder = 'Search...', className = '', dark = false }) {
  return (
    <form onSubmit={onSubmit} className={className}>
      <div className="relative w-full">
        <input
          type="search"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-lg border py-2 pl-4 pr-9 text-sm outline-none transition ${
            dark
              ? 'border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-premium-green/50 focus:ring-1 focus:ring-premium-green/30'
              : 'border-brand-border bg-brand-surface text-brand-charcoal placeholder:text-brand-muted focus:border-brand-green focus:ring-1 focus:ring-brand-green/30'
          }`}
        />
        <button
          type="submit"
          aria-label="Search"
          className={`absolute right-3 top-1/2 -translate-y-1/2 transition ${
            dark ? 'text-white/50 hover:text-premium-green' : 'text-brand-muted hover:text-brand-green-dark'
          }`}
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </form>
  )
}

export default SearchBar
