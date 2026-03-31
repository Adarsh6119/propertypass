import React from 'react'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { localities } from '@/app/data/localities'

export default function NearbyClusters({ currentSlug }) {
    // Find current locality
    const currentLocality = localities.find(loc => loc.slug === currentSlug)
    if (!currentLocality || !currentLocality.nearby || currentLocality.nearby.length === 0) {
        return null
    }

    // Resolve nearby slugs to actual loc objects to get their display names
    const nearbyLocs = currentLocality.nearby.map(nSlug => {
        return localities.find(loc => loc.slug === nSlug)
    }).filter(Boolean)

    if (nearbyLocs.length === 0) return null

    return (
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mt-12 mb-8">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-4 text-gray-900 border-b border-gray-200 pb-4">
                <MapPin className="text-green-600 w-5 h-5" />
                Explore Nearby Areas
            </h3>
            <p className="text-sm text-gray-500 mb-6">Continue your property search in these adjacent premium neighborhoods, fully verified by our legal team.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {nearbyLocs.map(loc => (
                    <Link 
                        key={loc.slug} 
                        href={`/plot-verification/${loc.slug}`}
                        className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:border-green-300 hover:shadow-md transition-all group"
                        title={`Verified plots in ${loc.displayName}`}
                    >
                        <div>
                            <span className="block font-bold text-gray-900 group-hover:text-green-700 transition-colors">
                                {loc.name}
                            </span>
                            <span className="text-xs text-gray-500">{loc.verifiedPlots || '50+'} Verified Plots</span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors text-green-600 font-bold">
                            &rarr;
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    )
}
