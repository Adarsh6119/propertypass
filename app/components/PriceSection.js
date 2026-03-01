import React from 'react';
import { IndianRupee } from 'lucide-react';
import Link from 'next/link';

export default function PriceSection({ localityName }) {
    const filters = [
        { title: `2 BHK Under 50 Lakh`, href: "/verified-properties-under-50-lakh-varanasi" },
        { title: `Plots Under 30 Lakh`, href: "/verified-properties-under-50-lakh-varanasi" },
        { title: `Ready to Move Under 60 Lakh`, href: "/verified-properties-under-50-lakh-varanasi" },
        { title: `3 BHK Under 80 Lakh`, href: "/verified-properties-under-50-lakh-varanasi" }
    ];

    return (
        <section className="py-12 bg-white border-t border-slate-100">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-10">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                        Popular Budgets in {localityName}
                    </h2>
                    <p className="text-gray-500 font-medium">Explore 100% verified properties matching your budget.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {filters.map((filter, idx) => (
                        <Link
                            key={idx}
                            href={filter.href}
                            className="bg-gray-50 hover:bg-green-50 border border-gray-100 hover:border-green-200 rounded-2xl p-6 text-center transition-all group flex flex-col items-center gap-3 relative overflow-hidden"
                        >
                            <div className="w-10 h-10 bg-white shadow-sm rounded-full flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform relative z-10">
                                <IndianRupee className="w-5 h-5" />
                            </div>
                            <span className="font-bold text-gray-800 text-sm group-hover:text-green-700 relative z-10">
                                {filter.title}
                            </span>
                            {/* Decorative background element on hover */}
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
