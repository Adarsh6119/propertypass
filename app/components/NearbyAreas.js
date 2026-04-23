import Link from 'next/link';
import { localities } from '@/app/data/localities';
import { MapPin, ChevronRight } from 'lucide-react';

export default function NearbyAreas({ nearbySlugs, currentLocalityName }) {
    if (!nearbySlugs || nearbySlugs.length === 0) return null;

    // Map slugs to actual locality objects
    const nearby = nearbySlugs.map(slug => localities.find(l => l.slug === slug)).filter(Boolean);

    if (nearby.length === 0) return null;

    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                            <MapPin className="h-6 w-6 text-green-600" />
                            Explore Nearby Areas
                        </h2>
                        <p className="text-gray-600 mt-1">Properties verified around {currentLocalityName}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {nearby.slice(0, 5).map(loc => (
                        <Link
                            key={loc.slug}
                            href={`/plot-verification/${loc.slug}`}
                            className="group block bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-green-500 hover:shadow-xl transition-all hover:-translate-y-1"
                        >
                            <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                                {loc.name}
                            </h3>
                            <div className="flex items-center justify-between mt-4 text-sm font-medium">
                                <span className="text-gray-500">{loc.verifiedPlots} Verified Plots</span>
                                <span className="text-green-600 flex items-center">
                                    View Report <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
