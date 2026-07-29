import Link from 'next/link';
import { localities } from '@/app/data/localities';
import { MapPin, ChevronRight, FileText, BookOpen } from 'lucide-react';

export default function NearbyAreas({ nearbySlugs, currentLocalityName }) {
    // Map slugs to actual locality objects
    const nearby = (nearbySlugs || []).map(slug => localities.find(l => l.slug === slug)).filter(Boolean);

    const guides = [
        { title: "Varanasi Circle Rates 2026 Guide", url: "/guides/circle-rate-varanasi-2026", desc: "Zone-wise government land rates & stamp duty rules" },
        { title: "VDA Approved Plot Kaise Check Kare", url: "/guides/vda-approved-plot-check", desc: "Step-by-step master plan Khasra verification" },
        { title: "UP RERA Registration Number Verification", url: "/guides/up-rera-verification", desc: "How to cross-verify builder registration on UP RERA portal" },
        { title: "Sale Deed vs Sale Agreement Comparison", url: "/guides/sale-deed-vs-agreement", desc: "Legal difference, stamp duty & registry requirements" },
    ];

    return (
        <section className="py-16 bg-white border-t border-gray-100">
            <div className="container mx-auto px-6 max-w-5xl">
                {nearby.length > 0 && (
                    <div className="mb-14">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                                    <MapPin className="h-6 w-6 text-green-600" />
                                    Explore Nearby Areas
                                </h2>
                                <p className="text-gray-600 mt-1">Plot verification & legal checks near {currentLocalityName}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {nearby.slice(0, 6).map(loc => (
                                <Link
                                    key={loc.slug}
                                    href={`/plot-verification/${loc.slug}`}
                                    className="group block bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-green-500 hover:shadow-xl transition-all hover:-translate-y-1"
                                >
                                    <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                                        {loc.name}
                                    </h3>
                                    <div className="flex items-center justify-between mt-4 text-sm font-medium">
                                        <span className="text-gray-500">Legal Check Available</span>
                                        <span className="text-green-600 flex items-center">
                                            View Details <ChevronRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {/* Informational Guides Section */}
                <div className="pt-8 border-t border-gray-100">
                    <div className="mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 flex items-center gap-2">
                            <BookOpen className="h-6 w-6 text-orange-600" />
                            Essential Varanasi Real Estate Legal Guides
                        </h2>
                        <p className="text-gray-600 mt-1">Learn how to protect your investment with our step-by-step verification resources</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {guides.map((g, idx) => (
                            <Link
                                key={idx}
                                href={g.url}
                                className="group block bg-orange-50/40 rounded-2xl p-6 border border-orange-100 hover:border-orange-500 hover:shadow-md transition-all"
                            >
                                <div className="flex items-start gap-3">
                                    <FileText className="h-5 w-5 text-orange-600 flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-bold text-base text-gray-900 group-hover:text-orange-600 transition-colors">
                                            {g.title}
                                        </h3>
                                        <p className="text-xs text-gray-600 mt-1 leading-relaxed">{g.desc}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

