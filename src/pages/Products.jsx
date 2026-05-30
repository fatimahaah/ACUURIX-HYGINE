import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CategoryIcon from '../components/CategoryIcon'
import { categoryGroups } from '../data/siteData'

function Products() {
  const [searchParams] = useSearchParams()
  const searchTerm = searchParams.get('search')?.toLowerCase().trim() || ''
  const [activeGroup, setActiveGroup] = useState('all')

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && categoryGroups.some((g) => g.id === hash)) {
      setActiveGroup(hash)
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    }
  }, [])

  const filtered = useMemo(() => {
    let groups =
      activeGroup === 'all'
        ? categoryGroups
        : categoryGroups.filter((g) => g.id === activeGroup)

    if (searchTerm) {
      groups = groups
        .map((group) => ({
          ...group,
          items: group.items.filter(
            (item) =>
              item.toLowerCase().includes(searchTerm) ||
              group.title.toLowerCase().includes(searchTerm),
          ),
        }))
        .filter((group) => group.items.length > 0 || group.title.toLowerCase().includes(searchTerm))
    }

    return groups
  }, [activeGroup, searchTerm])

  return (
    <>
      <PageHero
        label="Catalogue"
        title="Our Products"
        subtitle={
          searchTerm
            ? `Search results for "${searchParams.get('search')}"`
            : 'Browse our complete range — chemicals, equipment, janitorial, washroom & consumables.'
        }
      />

      {searchTerm && filtered.length === 0 && (
        <p className="mx-auto max-w-6xl px-6 pb-4 text-center text-brand-muted">
          No products found. Try a different search or{' '}
          <Link to="/products" className="text-brand-green-dark hover:underline">
            browse all categories
          </Link>
          .
        </p>
      )}

      <section className="sticky top-[110px] z-40 border-b border-brand-border bg-white/95 backdrop-blur sm:top-[120px] md:top-[130px]">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-6 py-4">
          <button
            type="button"
            onClick={() => setActiveGroup('all')}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
              activeGroup === 'all'
                ? 'bg-brand-green text-white'
                : 'bg-brand-surface text-brand-charcoal hover:bg-brand-green/10'
            }`}
          >
            All Categories
          </button>
          {categoryGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setActiveGroup(group.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                activeGroup === group.id
                  ? 'bg-brand-green text-white'
                  : 'bg-brand-surface text-brand-charcoal hover:bg-brand-green/10'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <div className="space-y-16">
          {filtered.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-44">
              <div className="flex flex-col gap-4 border-b border-brand-border pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <CategoryIcon type={group.id} />
                  <div>
                    <h2 className="text-2xl font-bold text-brand-charcoal">{group.title}</h2>
                    <p className="text-brand-muted">{group.tagline}</p>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-brand-green px-5 py-2 text-sm font-semibold text-brand-green-dark transition hover:bg-brand-green hover:text-white"
                >
                  Enquire Now
                </Link>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <Link
                    key={item}
                    to="/contact"
                    className="group flex items-center gap-3 rounded-xl border border-brand-border bg-white p-4 shadow-sm transition hover:border-brand-green hover:shadow-md"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green-dark transition group-hover:bg-brand-green group-hover:text-white">
                      →
                    </span>
                    <span className="text-sm font-medium text-brand-charcoal group-hover:text-brand-green-dark">
                      {item}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-brand-border bg-brand-surface">
        <div className="mx-auto max-w-6xl px-6 py-14 text-center">
          <h2 className="text-xl font-bold text-brand-charcoal">Custom formulations & bulk orders</h2>
          <p className="mt-2 text-brand-muted">Private label, toll blending, and raw material supply available.</p>
          <Link
            to="/services"
            className="mt-6 inline-block rounded-full bg-brand-green px-6 py-3 text-sm font-semibold text-white hover:bg-brand-green-hover"
          >
            View Services
          </Link>
        </div>
      </section>
    </>
  )
}

export default Products
