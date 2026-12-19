'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, IndianRupee, Home } from 'lucide-react'

const BUDGETS = [
  { value: '', label: 'Any budget' },
  { value: '10-lakh', label: 'Under ₹10 Lakh' },
  { value: '20-lakh', label: 'Under ₹20 Lakh' },
  { value: '30-lakh', label: 'Under ₹30 Lakh' },
  { value: '50-lakh', label: 'Under ₹50 Lakh' },
  { value: '1-crore', label: 'Under ₹1 Crore' },
]

const TYPES = [
  { value: '/residential-plot-in-varanasi', label: 'Residential plot' },
  { value: '/commercial-plot-in-varanasi', label: 'Commercial plot' },
  { value: '/vda-approved-plot-in-varanasi', label: 'VDA approved plot' },
  { value: '/nagar-nigam-plots-in-varanasi', label: 'Nagar Nigam plot' },
]

const fieldClass =
  'w-full appearance-none bg-transparent pl-9 pr-3 h-12 text-sm font-medium text-gray-900 outline-none cursor-pointer'

// Sends the visitor to the listing page that already exists for their choice:
// a locality page if one is picked, otherwise the budget page, otherwise the type page.
export default function HomeSearch({ localities = [] }) {
  const router = useRouter()
  const [locality, setLocality] = useState('')
  const [budget, setBudget] = useState('')
  const [type, setType] = useState(TYPES[0].value)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (locality) return router.push(`/plots-for-sale-in-${locality}-varanasi`)
    if (budget) return router.push(`/plots-under-${budget}-varanasi`)
    router.push(type)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-px overflow-hidden rounded-2xl border border-gray-300 bg-gray-200 shadow-lg md:grid-cols-[1.3fr_1fr_1fr_auto]"
      aria-label="Search verified plots in Varanasi"
    >
      <label className="relative block bg-white">
        <span className="sr-only">Locality</span>
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-600" />
        <select value={locality} onChange={(e) => setLocality(e.target.value)} className={fieldClass}>
          <option value="">All of Varanasi</option>
          {localities.map((loc) => (
            <option key={loc.slug} value={loc.slug}>{loc.name}</option>
          ))}
        </select>
      </label>
      <label className="relative block bg-white">
        <span className="sr-only">Budget</span>
        <IndianRupee className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-600" />
        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={fieldClass}>
          {BUDGETS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
        </select>
      </label>
      <label className="relative block bg-white">
        <span className="sr-only">Property type</span>
        <Home className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-green-600" />
        <select value={type} onChange={(e) => setType(e.target.value)} className={fieldClass}>
          {TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </label>
      <button type="submit" className="flex h-12 items-center justify-center gap-2 bg-green-600 px-7 text-sm font-semibold text-white transition-colors hover:bg-green-700">
        <Search className="h-4 w-4" /> Search
      </button>
    </form>
  )
}
