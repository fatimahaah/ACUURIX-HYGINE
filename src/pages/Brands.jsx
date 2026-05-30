import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { brands } from '../data/siteData'

function Brands() {
  return (
    <>
      <PageHero
        title="Our Brands"
        subtitle="We represent leading international manufacturers in cleaning chemicals and equipment."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          title="International Partners"
          subtitle="Carefully selected brands to match your project requirements and budget."
        />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => (
            <div
              key={brand}
              className="flex items-center justify-center rounded-xl border border-brand-border bg-brand-surface px-6 py-10 transition hover:border-brand-green hover:bg-white"
            >
              <span className="text-lg font-semibold text-brand-charcoal">{brand}</span>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-brand-muted">
          Portfolio includes chemical brands, scrubber dryers, sweepers, vacuum cleaners, janitorial
          ranges, and washroom hygiene solutions.
        </p>
      </section>

      <section className="border-t border-brand-border bg-gradient-to-r from-brand-green/15 to-brand-green-dark/5">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center">
          <h2 className="text-xl font-semibold text-brand-charcoal">Become a distribution partner</h2>
          <p className="mt-2 text-brand-muted">Contact us to discuss brand representation and supply agreements.</p>
          <Link
            to="/contact"
            className="mt-6 inline-block rounded-lg bg-brand-green px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-green-hover"
          >
            Contact Sales
          </Link>
        </div>
      </section>
    </>
  )
}

export default Brands
