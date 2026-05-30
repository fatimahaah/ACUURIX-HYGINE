import { Link } from 'react-router-dom'
import logo from '../assets/LOGO.png'
import { contactInfo, productCategories } from '../data/siteData'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Brands', to: '/brands' },
  { label: 'Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

function Footer() {
  return (
    <footer className="bg-brand-charcoal text-white">
      <div className="border-b border-white/10 bg-gradient-to-r from-brand-green-dark to-brand-charcoal">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
          <div>
            <p className="text-lg font-bold">Need a product quote?</p>
            <p className="text-sm text-white/70">Our team responds within 24 hours.</p>
          </div>
          <Link
            to="/contact"
            className="rounded-full bg-brand-green px-8 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-brand-green-hover"
          >
            Contact Us Today
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="inline-block rounded-xl bg-white p-3">
            <img src={logo} alt="Accurix Hygiene Solutions" className="h-14 w-auto" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Your one-stop source for hygiene chemicals, janitorial supplies, and professional
            cleaning equipment across the UAE & GCC.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-green">Quick Links</h3>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-white/60 transition hover:text-brand-green">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-green">Products</h3>
          <ul className="space-y-2.5">
            {productCategories.slice(0, 6).map((cat) => (
              <li key={cat.id}>
                <Link to="/products" className="text-sm text-white/60 transition hover:text-brand-green">
                  {cat.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-green">Contact</h3>
          <ul className="space-y-3 text-sm text-white/60">
            <li className="flex gap-2">
              <span className="text-brand-green">Tel</span>
              <a href={`tel:${contactInfo.phone}`} className="hover:text-white">{contactInfo.phone}</a>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-green">Mob</span>
              <a href={`tel:${contactInfo.mobile}`} className="hover:text-white">{contactInfo.mobile}</a>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-green">Email</span>
              <a href={`mailto:${contactInfo.email}`} className="hover:text-white">{contactInfo.email}</a>
            </li>
            <li>{contactInfo.address}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Accurix Hygiene Solutions LLP. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
