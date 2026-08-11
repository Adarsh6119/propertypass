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
                        <h4 className="text-lg font-bold mb-4 text-green-500">Buy Verified Plots</h4>
                        <ul className="space-y-2.5 text-gray-400 text-sm">
                            <li><Link href="/vda-approved-hub" className="hover:text-white font-semibold text-green-400">🛡️ VDA Approved Hub</Link></li>
                            <li><Link href="/plots-for-sale-in-sigra-varanasi" className="hover:text-white">Plots for Sale in Sigra</Link></li>
                            <li><Link href="/plots-for-sale-in-lanka-varanasi" className="hover:text-white">Plots for Sale in Lanka</Link></li>
                            <li><Link href="/plots-for-sale-in-pindra-varanasi" className="hover:text-white">Plots for Sale in Pindra</Link></li>
                            <li><Link href="/plots-for-sale-in-shivpur-varanasi" className="hover:text-white">Plots for Sale in Shivpur</Link></li>
                            <li><Link href="/plots-under-20-lakh-varanasi" className="hover:text-white text-amber-400 font-bold">Plots Under 20 Lakhs</Link></li>
                            <li><Link href="/plots-under-30-lakh-varanasi" className="hover:text-white text-amber-400 font-bold">Plots Under 30 Lakhs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                            <li><Link href="/#how-it-works" className="hover:text-white">Process</Link></li>
                            <li><Link href="/blog" className="hover:text-white">Market Blog</Link></li>
                            <li><Link href="/#pricing" className="hover:text-white">Pricing Plans</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Contact Us</h4>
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
                    <h4 className="text-lg font-bold mb-8 text-white flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-green-500" /> Areas We Serve in Varanasi
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {Object.entries(zones).map(([zoneName, zoneLocalities]) => (
                            <div key={zoneName}>
                                <h5 className="text-green-500 font-semibold mb-4 text-sm uppercase tracking-wider">{zoneName}</h5>
                                <ul className="space-y-2.5 text-sm text-gray-400 flex flex-col flex-wrap max-h-[300px]">
                                    {zoneLocalities.slice(0, 15).map(loc => (
                                        <li key={loc.slug}>
                                            <Link href={`/plot-verification/${loc.slug}`} className="hover:text-white transition-colors">
                                                {loc.name}
                                            </Link>
                                        </li>
                                    ))}
                                    {zoneLocalities.length > 15 && (
                                        <li>
                                            <Link href={`/varanasi-property-verification#${zoneName.toLowerCase().replace(/\s+/g, '-')}`} className="text-green-500 hover:text-green-400 italic text-xs mt-1 inline-block font-medium">
                                                + {zoneLocalities.length - 15} more areas →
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
