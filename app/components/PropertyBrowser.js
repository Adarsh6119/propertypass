'use client'

// Sort and filter controls for a listing grid. Every card is in the server-rendered
// HTML (client components are still rendered on the server), so crawlers see the
// full list; the controls only reorder or hide cards in the browser.

import { useMemo, useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import PropertyCard from '@/app/components/PropertyCard'

const SORTS = [
    { value: 'default', label: 'Featured first' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
    { value: 'newest', label: 'Newest first' },
]

const BUDGETS = [
    { value: '', label: 'Any budget', max: Infinity },
    { value: '1000000', label: 'Under ₹10 Lakh', max: 1000000 },
    { value: '2000000', label: 'Under ₹20 Lakh', max: 2000000 },
    { value: '3000000', label: 'Under ₹30 Lakh', max: 3000000 },
    { value: '5000000', label: 'Under ₹50 Lakh', max: 5000000 },
    { value: '10000000', label: 'Under ₹1 Crore', max: 10000000 },
]

const TYPE_LABEL = { plot: 'Plot', house: 'House', flat: 'Flat', commercial: 'Commercial' }

const titleCase = (text) => String(text).replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())

const selectClass =
    'h-10 rounded-lg border border-gray-300 bg-white px-3 text-sm font-medium text-gray-900 outline-none transition-colors hover:border-gray-500 focus:border-green-600'

export default function PropertyBrowser({ properties = [] }) {
    const [sort, setSort] = useState('default')
    const [locality, setLocality] = useState('')
    const [budget, setBudget] = useState('')
    const [type, setType] = useState('')

    const localities = useMemo(
        () => [...new Set(properties.map((p) => String(p.locality || '').toLowerCase().trim()).filter(Boolean))].sort(),
        [properties]
    )
    const types = useMemo(
        () => [...new Set(properties.map((p) => p.property_type || 'plot'))].sort(),
        [properties]
    )

    const visible = useMemo(() => {
        const max = (BUDGETS.find((b) => b.value === budget) || BUDGETS[0]).max
        const list = properties.filter((p) => {
            if (locality && String(p.locality || '').toLowerCase().trim() !== locality) return false
            if (type && (p.property_type || 'plot') !== type) return false
            if (max !== Infinity && !((Number(p.price) || 0) > 0 && Number(p.price) <= max)) return false
            return true
        })
        if (sort === 'price-asc') return [...list].sort((a, b) => (Number(a.price) || Infinity) - (Number(b.price) || Infinity))
        if (sort === 'price-desc') return [...list].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0))
        if (sort === 'newest') return [...list].sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
        return list
    }, [properties, sort, locality, budget, type])

    const filtered = Boolean(locality || budget || type)
    const reset = () => { setLocality(''); setBudget(''); setType('') }

    return (
        <div>
            <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-3 sm:flex-row sm:flex-wrap sm:items-center">
                <span className="flex items-center gap-2 px-1 text-[11px] font-semibold uppercase text-gray-600">
                    <SlidersHorizontal className="h-4 w-4" /> Filter
                </span>
                {localities.length > 1 && (
                    <select aria-label="Filter by locality" value={locality} onChange={(e) => setLocality(e.target.value)} className={selectClass}>
                        <option value="">All localities</option>
                        {localities.map((l) => <option key={l} value={l}>{titleCase(l)}</option>)}
                    </select>
                )}
                <select aria-label="Filter by budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={selectClass}>
                    {BUDGETS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
                </select>
                {types.length > 1 && (
                    <select aria-label="Filter by property type" value={type} onChange={(e) => setType(e.target.value)} className={selectClass}>
                        <option value="">All types</option>
                        {types.map((t) => <option key={t} value={t}>{TYPE_LABEL[t] || titleCase(t)}</option>)}
                    </select>
                )}
                {filtered && (
                    <button type="button" onClick={reset} className="flex h-10 items-center gap-1 px-2 text-sm font-medium text-gray-600 hover:text-gray-900">
                        <X className="h-4 w-4" /> Clear
                    </button>
                )}
                <div className="flex items-center gap-2 sm:ml-auto">
                    <span className="text-xs text-gray-500" aria-live="polite">
                        {visible.length} of {properties.length}
                    </span>
                    <select aria-label="Sort properties" value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
                        {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                </div>
            </div>

            {visible.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((prop) => (
                        <PropertyCard key={prop.id} prop={prop} headingLevel="h3" />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-gray-300 px-6 py-14 text-center">
                    <p className="text-[15px] font-semibold text-gray-900">No property matches these filters</p>
                    <p className="mt-1 text-sm text-gray-600">Try a wider budget or another locality.</p>
                    <button type="button" onClick={reset} className="pp-btn-outline mt-5">Clear filters</button>
                </div>
            )}
        </div>
    )
}
