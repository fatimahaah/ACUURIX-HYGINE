export const contactInfo = {
  phone: '+971 4 000 0000',
  mobile: '+971 50 000 0000',
  email: 'info@acuurixhygine.com',
  address: 'Dubai, United Arab Emirates',
  poBox: '00000',
  hours: 'Sun – Thu: 8:00 AM – 6:00 PM',
}

export const stats = [
  { value: '40+', label: 'International Brands' },
  { value: '500+', label: 'Products Supplied' },
  { value: '15+', label: 'Years Experience' },
  { value: '50+', label: 'Team Professionals' },
]

export const trustFeatures = [
  { id: 'quality', title: 'Premium Quality', sub: 'International Standards', icon: 'shield' },
  { id: 'innovation', title: 'Innovative Solutions', sub: 'Advanced Technology', icon: 'flask' },
  { id: 'global', title: 'Global Reach', sub: 'Trusted Worldwide', icon: 'globe' },
  { id: 'sustainable', title: 'Sustainable Future', sub: 'Responsible Chemistry', icon: 'leaf' },
]

export const categoryGroups = [
  {
    id: 'chemicals',
    title: 'Chemicals & Hygiene',
    tagline: 'Professional grade formulations',
    items: [
      'Disinfectants & Sanitizers',
      'Floor Care & Carpet Care',
      'Laundry & Autocare',
      'Industrial Cleaning Chemicals',
      'Personal Care Products',
      'Housekeeping Chemicals',
    ],
  },
  {
    id: 'equipment',
    title: 'Cleaning Equipment',
    tagline: 'Machines for every facility',
    items: [
      'Ride-On & Walk-Behind Scrubbers',
      'Sweepers & Road Sweepers',
      'Vacuum Cleaners',
      'Pressure Washers',
      'Carpet Extractors',
      'Single Disc / Buffing Machines',
      'Window Cleaning Equipment',
      'Cleaning Robots',
    ],
  },
  {
    id: 'janitorial',
    title: 'Janitorial & Housekeeping',
    tagline: 'Complete facility supplies',
    items: [
      'Mops & Buckets',
      'Janitorial Trolleys',
      'Brushes & Hand Tools',
      'Dust Pans & Wipers',
      'Garbage Bins',
      'Mats & Accessories',
      'Sponge & Scourer',
      'Soft & Hard Brooms',
    ],
  },
  {
    id: 'washroom',
    title: 'Washroom Solutions',
    tagline: 'Hygiene services & dispensers',
    items: [
      'Soap Dispensers',
      'Paper Dispensers & Products',
      'Hand Dryers',
      'Air Fresheners',
      'Tissue & Towels',
      'Bins & Vending',
      'Washroom Hygiene Services',
    ],
  },
  {
    id: 'consumables',
    title: 'Disposables & Consumables',
    tagline: 'Daily use facility products',
    items: [
      'Disposable Products',
      'Cleaning Pads & Consumables',
      'Toilet Tools',
      'Sticks & Accessories',
      'Floor Pads',
    ],
  },
  {
    id: 'raw-materials',
    title: 'Raw Materials & Bulk',
    tagline: 'Manufacturing & toll blending',
    items: [
      'Surfactants & Solvents',
      'Bio-based Products',
      'Formulated Concentrates',
      'Toll Blending',
      'Private Label Support',
    ],
  },
]

export const productCategories = categoryGroups.map((group) => ({
  id: group.id,
  title: group.title,
  description: group.tagline,
  icon: group.id,
  items: group.items,
}))

export const brands = [
  'Tiger', 'Odorite', 'Fimap', 'IPC', 'Powerboss', 'Husqvarna',
  'Sutter', 'TTS', 'Eurovac', 'Jofel', 'FactoryCat', 'Santoemma',
]

export const services = [
  {
    title: 'Product Distribution',
    description: 'Complete range of hygiene, chemicals, and cleaning equipment for UAE, GCC, and Africa.',
  },
  {
    title: 'Private Labeling',
    description: 'Build your own branded product line with low minimums and fast turnaround.',
  },
  {
    title: 'Equipment Sales & Rental',
    description: 'Industrial scrubbers, sweepers, and machinery — purchase or short and long-term rental.',
  },
  {
    title: 'Washroom Hygiene Services',
    description: 'Scheduled servicing, dispenser refills, and facility hygiene programs.',
  },
  {
    title: 'After-Sales & Spare Parts',
    description: 'Service centers, maintenance, training, and genuine spare parts support.',
  },
  {
    title: 'Custom Formulations',
    description: 'Toll blending and tailored chemical solutions for your operational needs.',
  },
]

export const whyChooseUs = [
  {
    title: 'One-Stop Source',
    description: 'Chemicals, consumables, equipment, and washroom solutions under one roof.',
  },
  {
    title: 'Hospitality & Industrial Focus',
    description: 'Trusted by hotels, hospitals, schools, restaurants, and corporate facilities.',
  },
  {
    title: 'Regional Logistics',
    description: 'Sales, marketing, and logistics support across UAE, GCC, and African markets.',
  },
  {
    title: 'Quality & Compliance',
    description: 'Products sourced from leading manufacturers with MSDS and label support.',
  },
]

export const clients = [
  'Hotels & Resorts', 'Hospitals', 'Schools', 'Restaurant Chains',
  'Government', 'Corporate Offices', 'Facilities Management', 'Cleaning Contractors',
]
