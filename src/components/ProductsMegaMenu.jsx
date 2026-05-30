import { Link } from 'react-router-dom'
import { categoryGroups } from '../data/siteData'

function ProductsMegaMenu({ onClose }) {
  return (
    <div className="absolute left-0 right-0 top-full border-b border-brand-border bg-white shadow-xl">
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 md:grid-cols-2 lg:grid-cols-3">
        {categoryGroups.map((group) => (
          <div key={group.id}>
            <Link
              to={`/products#${group.id}`}
              onClick={onClose}
              className="text-sm font-semibold text-brand-green-dark hover:text-brand-green-hover"
            >
              {group.title}
            </Link>
            <ul className="mt-3 space-y-1.5">
              {group.items.map((item) => (
                <li key={item}>
                  <Link
                    to="/contact"
                    onClick={onClose}
                    className="text-sm text-brand-muted transition hover:text-brand-charcoal"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-brand-border bg-brand-surface px-6 py-3 text-center">
        <Link
          to="/products"
          onClick={onClose}
          className="text-sm font-medium text-brand-green-dark hover:underline"
        >
          View all product categories →
        </Link>
      </div>
    </div>
  )
}

export default ProductsMegaMenu
