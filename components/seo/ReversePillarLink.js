import React from 'react'
import Link from 'next/link'
import { ChevronRight, ShieldCheck } from 'lucide-react'

export default function ReversePillarLink({ type }) {
    let pillar = { url: '/', label: 'Home' };
    
    if (type === 'blog') {
        pillar = { url: '/blog', label: 'Explore Our Property Buying Guides' };
    } else if (type === 'locality' || type === 'verification') {
        pillar = { url: '/plot-verification-varanasi', label: 'Browse Verified Varanasi Plots' };
    } else if (type === 'vda') {
        pillar = { url: '/vda-approved-hub', label: 'Check VDA Approved Layouts' };
    }

    return (
        <div className="mt-12 py-8 border-t border-gray-100">
            <div className="flex flex-col md:flex-row items-center justify-between bg-green-50/50 rounded-2xl p-6 md:p-8 gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center text-white shrink-0">
                        <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900">Expert Guidance Available</h4>
                        <p className="text-sm text-gray-600">Part of our comprehensive {pillar.label} initiative.</p>
                    </div>
                </div>
                <Link 
                    href={pillar.url}
                    className="flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-xl font-bold border border-green-200 hover:bg-green-600 hover:text-white transition-all group whitespace-nowrap"
                >
                    Back to {pillar.label}
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    )
}
