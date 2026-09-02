'use client'

import React from 'react'
import Link from 'next/link'
import { Shield, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'
import { localities } from '@/app/data/localities'
import { groupLocalitiesByZone } from '@/app/utils/zone-mapper'

export default function Footer() {
    const zones = groupLocalitiesByZone(localities);
    return (
        <footer className="bg-gray-950 text-white py-16 border-t border-gray-900">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-12 h-12 bg-green-600 rounded-2xl flex items-center justify-center shadow-xl shadow-green-900/20 group-hover:bg-green-500 transition-colors">
                                <Shield className="h-7 w-7 text-white" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">PropertyPass.in</span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Varanasi's leading property verification platform. We bridge the trust gap between buyers and sellers with 100% verified legal documentation.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-green-600 transition-colors border border-white/10">
                                <ExternalLink className="h-5 w-5" />
                            </div>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-4 text-green-500">Buy Verified Plots</h3>
                        <ul className="space-y-2.5 text-gray-400 text-sm">
                            <li><Link href="/residential-plot-in-varanasi" className="hover:text-white font-bold text-green-400">🏡 Residential Plot in Varanasi</Link></li>
                            <li><Link href="/commercial-plot-in-varanasi" className="hover:text-white font-bold text-amber-400">🏢 Commercial Plot in Varanasi</Link></li>
                            <li><Link href="/vda-approved-plot-in-varanasi" className="hover:text-white font-bold text-emerald-400">🛡️ VDA Approved Plot in Varanasi</Link></li>
                            <li><Link href="/vda-approved-hub" className="hover:text-white font-semibold text-green-400">VDA Approved Hub</Link></li>
                            <li><Link href="/plots-for-sale-in-sigra-varanasi" className="hover:text-white">Plots for Sale in Sigra</Link></li>
                            <li><Link href="/plots-for-sale-in-lanka-varanasi" className="hover:text-white">Plots for Sale in Lanka</Link></li>
                            <li><Link href="/plots-under-20-lakh-varanasi" className="hover:text-white text-gray-300 font-semibold">Plots Under 20 Lakhs</Link></li>
                            <li><Link href="/plots-under-30-lakh-varanasi" className="hover:text-white text-gray-300 font-semibold">Plots Under 30 Lakhs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6">Quick Links & Guides</h3>
                        <ul className="space-y-2.5 text-gray-400 text-sm">
                            <li><Link href="/registry-process-in-varanasi" className="hover:text-white font-semibold text-green-400">📜 Property Registry Process 2026</Link></li>
                            <li><Link href="/tools/stamp-duty-calculator" className="hover:text-white font-semibold text-emerald-400">🧮 Stamp Duty Calculator</Link></li>
                            <li><Link href="/varanasi-property-verification" className="hover:text-white">Verification Hub</Link></li>
                            <li><Link href="/blog" className="hover:text-white">Market Blog & Guides</Link></li>
                            <li><Link href="/#features" className="hover:text-white">Verification Features</Link></li>
                            <li><Link href="/#how-it-works" className="hover:text-white">How It Works</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-lg font-bold mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-green-500" />
                                <a href="mailto:helppropertypass@gmail.com">helppropertypass@gmail.com</a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-green-500" />
                                <a href="tel:+918400565666">+91 84005 65666</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-green-500" />
                                <span>Varanasi, Uttar Pradesh, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Zone Localities Link Block */}
                <div className="border-t border-gray-900 pt-12 pb-8 mb-8">
                    <h3 className="text-lg font-bold mb-8 text-white flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-green-500" /> Areas We Serve in Varanasi
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {Object.entries(zones).map(([zoneName, zoneLocalities]) => (
                            <div key={zoneName}>
                                <h4 className="text-green-500 font-semibold mb-4 text-sm uppercase tracking-wider">{zoneName}</h4>
                                <ul className="space-y-2 text-sm text-gray-400">
                                    {zoneLocalities.slice(0, 10).map(loc => (
                                        <li key={loc.slug}>
                                            <Link href={`/plot-verification/${loc.slug}`} className="hover:text-white transition-colors">
                                                {loc.name}
                                            </Link>
                                        </li>
                                    ))}
                                    {zoneLocalities.length > 10 && (
                                        <li>
                                            <Link href={`/varanasi-property-verification#${zoneName.toLowerCase().replace(/\s+/g, '-')}`} className="text-green-500 hover:text-green-400 italic text-xs mt-1 inline-block font-medium">
                                                + {zoneLocalities.length - 10} more areas →
                                            </Link>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-gray-900 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-gray-500 text-sm flex items-center gap-2">
                        <span>© 2026 PropertyPass.</span>
                        <span className="hidden md:inline">|</span>
                        <span>All rights reserved.</span>
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="/terms" className="text-xs text-gray-400 hover:text-white uppercase tracking-widest">Terms</Link>
                        <Link href="/privacy" className="text-xs text-gray-400 hover:text-white uppercase tracking-widest">Privacy</Link>
                        <Link href="/vda-approved-hub" className="text-xs font-bold text-green-500 group flex items-center gap-1">
                            VDA HUB <Shield className="h-3 w-3" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
