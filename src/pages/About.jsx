import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { stats, whyChooseUs } from '../data/siteData'

function About() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Building Cleaner, Safer Environments"
        subtitle="Your trusted partner for hygiene, cleaning chemicals, and professional equipment in the region."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading align="left" title="Our Story" />
            <div className="space-y-4 text-brand-muted">
              <p>
                Accurix Hygiene Solutions LLP is a professionally managed company engaged in the distribution
                of hygiene and cleaning products for use in homes and the hospitality industry.
                Established with a focus on quality and service, we serve hotels, schools, hospitals,
                restaurant chains, government, and corporate establishments.
              </p>
              <p>
                Our team of dedicated professionals provides round-the-clock support for sales,
                marketing, and logistics across the UAE, GCC, and African countries. We continuously
                adapt to customer feedback and evolving standards to deliver high-quality products
                and reliable service.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-brand-border bg-brand-surface p-6 text-center"
              >
                <p className="text-2xl font-semibold text-brand-green-dark">{item.value}</p>
                <p className="mt-1 text-sm text-brand-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-surface">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <SectionHeading title="Our Mission" subtitle="Clean environments. Trusted partnerships. Sustainable growth." />
          <p className="mx-auto max-w-3xl text-center text-brand-muted leading-relaxed">
            We aim to be the region&apos;s preferred cleaning solutions company — offering environmentally
            responsible products, competitive pricing, and exceptional after-sales support. From
            chemicals and consumables to heavy-duty machinery, we help facilities maintain the highest
            standards of hygiene and cleanliness.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading title="Why Accurix Hygiene Solutions" />
        <div className="grid gap-6 sm:grid-cols-2">
          {whyChooseUs.map((item) => (
            <div key={item.title} className="flex gap-4 rounded-xl border border-brand-border bg-white p-6 shadow-sm">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green-dark">
                ✓
              </div>
              <div>
                <h3 className="font-medium text-brand-charcoal">{item.title}</h3>
                <p className="mt-1 text-sm text-brand-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default About
