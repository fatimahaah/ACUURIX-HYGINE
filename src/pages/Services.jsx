import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { services } from '../data/siteData'

function Services() {
  return (
    <>
      <PageHero
        title="Services"
        subtitle="Distribution, private labeling, equipment rental, washroom hygiene, and after-sales support."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          title="What We Offer"
          subtitle="End-to-end solutions for facilities, contractors, and distributors."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl border border-brand-border bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-medium text-brand-charcoal">{service.title}</h3>
              <p className="mt-3 text-sm text-brand-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-brand-charcoal">Private Labeling</h2>
              <p className="mt-4 text-brand-muted leading-relaxed">
                Build your own branded product line with low minimum orders and fast turnaround.
                Our team supports label design, MSDS, packaging, and marketing literature —
                so your brand stays top of mind with every use.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-charcoal">Equipment & Rental</h2>
              <p className="mt-4 text-brand-muted leading-relaxed">
                Industrial scrubbers, sweepers, vacuums, and pressure washers available for purchase
                or short and long-term rental. Service centers provide maintenance, spare parts, and training.
              </p>
            </div>
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="rounded-lg bg-brand-green px-6 py-3 text-sm font-medium text-white transition hover:bg-brand-green-hover"
            >
              Discuss Your Requirements
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Services
