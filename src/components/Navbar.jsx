import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import logo from '../assets/LOGO.png'
import SearchBar from './SearchBar'
import { contactInfo } from '../data/siteData'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Brands', to: '/brands' },
  { label: 'Services', to: '/services' },
]

const extraLinks = [
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

const navLinkClass = ({ isActive }) =>
  `text-sm font-semibold transition ${
    isActive
      ? 'text-brand-green'
      : 'text-brand-green-dark hover:text-brand-green'
  }`

function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  function handleSearch(e) {
    e.preventDefault()
    const q = searchQuery.trim()
    if (q) {
      navigate(`/products?search=${encodeURIComponent(q)}`)
      setMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border/50 bg-white/95 backdrop-blur">
      <div className="w-full px-4 py-3 sm:px-6 sm:py-4 lg:px-10">
        <div className="relative mx-auto w-full max-w-6xl">
          <div className="relative flex min-h-[64px] w-full items-center rounded-full border border-brand-border/60 bg-white pl-[5.75rem] pr-3 shadow-lg sm:min-h-[72px] sm:pl-32 sm:pr-5 md:pl-36">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="absolute left-0 top-1/2 z-20 -translate-y-1/2 sm:left-1 md:left-2"
            >
              <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white p-2 shadow-xl ring-4 ring-white sm:h-[100px] sm:w-[100px] sm:ring-[5px] md:h-[110px] md:w-[110px]">
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full ring-2 ring-brand-green/40">
                  <img
                    src={logo}
                    alt="Accurix Hygiene Solutions"
                    className="h-full w-full object-contain p-1"
                  />
                </div>
              </div>
            </Link>

            <nav className="hidden flex-1 items-center justify-center gap-6 md:flex lg:gap-10">
              {navLinks.map((link) => (
                <NavLink key={link.to} to={link.to} className={navLinkClass}>
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex flex-1 md:hidden" />

            <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
              <SearchBar
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSubmit={handleSearch}
                placeholder="Search..."
                compact
                className="hidden w-40 lg:block xl:w-56 2xl:w-72"
              />

              <Link
                to="/contact"
                className="hidden shrink-0 rounded-full bg-brand-green-dark px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-brand-charcoal sm:inline-flex sm:px-6 sm:text-sm"
              >
                Reach Out
              </Link>

              <button
                type="button"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((v) => !v)}
                className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full transition hover:bg-brand-surface"
              >
                <span className={`h-0.5 w-5 rounded-full bg-brand-muted transition ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
                <span className={`h-0.5 w-5 rounded-full bg-brand-muted transition ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`h-0.5 w-5 rounded-full bg-brand-muted transition ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-brand-border bg-white shadow-lg md:hidden">
          <div className="mx-auto max-w-6xl px-4 py-4">
            <SearchBar
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onSubmit={handleSearch}
              placeholder="Search products..."
            />
          </div>
          <ul className="mx-auto max-w-6xl border-t border-brand-border px-4 py-2">
            {[...navLinks, ...extraLinks.filter((l) => l.to !== '/')].map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block border-b border-brand-border/50 py-3.5 text-sm font-semibold ${
                      isActive ? 'text-brand-green' : 'text-brand-green-dark'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="py-3">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="block rounded-full bg-brand-green-dark py-3.5 text-center text-sm font-bold uppercase tracking-wider text-white"
              >
                Reach Out
              </Link>
            </li>
          </ul>
          <div className="border-t border-brand-border bg-brand-surface px-4 py-3 text-center text-sm text-brand-muted">
            <a href={`tel:${contactInfo.phone}`} className="hover:text-brand-green-dark">
              {contactInfo.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
