import { Link } from 'react-router-dom'
import PremiumHero from '../components/PremiumHero'
import HeroTrustStats from '../components/HeroTrustStats'
import SectionHeading from '../components/SectionHeading'
import CategoryCard from '../components/CategoryCard'
import { categoryGroups, brands, whyChooseUs, clients } from '../data/siteData'

function Home() {
  return (
    <>
      <PremiumHero />
      <HeroTrustStats />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <SectionHeading
          label="Our Range"
          title="Product Categories"
          subtitle="Complete solutions — from industrial chemicals to heavy-duty cleaning machinery."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categoryGroups.map((group, index) => (
            <CategoryCard key={group.id} group={group} index={index} />
          ))}
        </div>
      </section>

      {/* About strip */}
      <section className="overflow-hidden bg-brand-surface">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              label="Who We Are"
              title="Leading Cleaning Solutions Partner in the Region"
              subtitle="Professionally managed distribution with dedicated logistics across UAE, GCC & Africa."
            />
            <p className="text-brand-muted leading-relaxed">
              Accurix Hygiene Solutions LLP distributes premium hygiene products for hospitality,
              healthcare, education, and corporate sectors — backed by experienced professionals
              and international brand partnerships.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-green-dark px-6 py-3 text-sm font-bold text-white transition hover:bg-brand-green"
            >
              Discover Our Story →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {whyChooseUs.map((item, i) => (
              <div
                key={item.title}
                className="rounded-2xl border border-brand-border bg-white p-5 shadow-sm transition hover:border-brand-green/40 hover:shadow-md"
              >
                <span className="text-2xl font-black text-brand-green/30">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-2 font-bold text-brand-charcoal">{item.title}</h3>
                <p className="mt-1 text-xs text-brand-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands marquee */}
      <section className="border-y border-brand-border bg-white py-14">
        <SectionHeading label="Partners" title="Trusted International Brands" />
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-4">
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="shrink-0 rounded-xl border border-brand-border bg-brand-surface px-8 py-4 text-sm font-bold text-brand-charcoal"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link to="/brands" className="text-sm font-bold text-brand-green-dark hover:underline">
            View all brand partners →
          </Link>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeading label="Sectors" title="Industries We Serve" />
        <div className="flex flex-wrap justify-center gap-3">
          {clients.map((client) => (
            <span
              key={client}
              className="rounded-full border border-brand-green/20 bg-gradient-to-r from-brand-green/10 to-transparent px-6 py-3 text-sm font-semibold text-brand-green-dark transition hover:border-brand-green hover:shadow-md"
            >
              {client}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-green via-brand-green-hover to-brand-green-dark" />
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6 py-20 text-center text-white">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Ready to elevate your hygiene standards?</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/90">
            Download our full product catalogue or speak with our team for a tailored quote.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-white px-8 py-4 text-sm font-bold text-brand-green-dark shadow-xl transition hover:bg-brand-surface"
            >
              Request Catalogue
            </Link>
            <Link
              to="/products"
              className="rounded-full border-2 border-white/50 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
