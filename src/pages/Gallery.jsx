import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'

const galleryItems = [
  { title: 'Industrial Scrubbers', category: 'Equipment' },
  { title: 'Janitorial Trolleys', category: 'Housekeeping' },
  { title: 'Washroom Dispensers', category: 'Hygiene' },
  { title: 'Floor Care Chemicals', category: 'Chemicals' },
  { title: 'Carpet Extractors', category: 'Equipment' },
  { title: 'Pressure Washers', category: 'Equipment' },
  { title: 'Paper Products', category: 'Consumables' },
  { title: 'Cleaning Robots', category: 'Technology' },
  { title: 'Warehouse & Logistics', category: 'Facilities' },
]

function Gallery() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A glimpse of our products, equipment, and facility solutions."
      />

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading title="Product & Project Gallery" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <div
              key={item.title}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-brand-border bg-gradient-to-br from-brand-surface to-brand-green/10"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="text-xs font-medium uppercase tracking-wider text-brand-green-dark">
                  {item.category}
                </span>
                <p className="mt-2 text-lg font-medium text-brand-charcoal">{item.title}</p>
              </div>
              <div className="absolute inset-0 bg-brand-green/0 transition group-hover:bg-brand-green/5" />
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-brand-muted">
          Replace placeholders with your product and project photos.
        </p>
      </section>
    </>
  )
}

export default Gallery
