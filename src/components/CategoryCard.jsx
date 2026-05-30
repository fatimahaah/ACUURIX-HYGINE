import { Link } from 'react-router-dom'
import CategoryIcon from './CategoryIcon'

function CategoryCard({ group, index = 0, showItems = true }) {
  return (
    <article
      className="card-shine group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-border/80 bg-white shadow-sm transition duration-500 hover:-translate-y-2 hover:border-brand-green/50 hover:shadow-xl hover:shadow-brand-green/10"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative border-b border-brand-border bg-gradient-to-br from-brand-green/5 via-white to-brand-surface p-6">
        <div className="absolute right-4 top-4 text-5xl font-black text-brand-green/10 transition group-hover:text-brand-green/20">
          {String(index + 1).padStart(2, '0')}
        </div>
        <CategoryIcon type={group.id} className="transition group-hover:scale-110" />
        <h3 className="mt-4 text-lg font-bold text-brand-charcoal transition group-hover:text-brand-green-dark">
          {group.title}
        </h3>
        <p className="mt-1 text-sm text-brand-muted">{group.tagline}</p>
      </div>

      {showItems && (
        <ul className="flex flex-1 flex-col gap-2.5 p-6">
          {group.items.slice(0, 5).map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-brand-charcoal">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
              {item}
            </li>
          ))}
          {group.items.length > 5 && (
            <li className="pl-4 text-xs font-medium text-brand-green-dark">
              +{group.items.length - 5} more products
            </li>
          )}
        </ul>
      )}

      <div className="mt-auto border-t border-brand-border bg-brand-surface/50 p-4">
        <Link
          to={`/products#${group.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-green-dark transition group-hover:gap-3 hover:text-brand-green-hover"
        >
          Explore category
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

export default CategoryCard
