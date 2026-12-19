// Server component: the locality list is rendered into HTML on the server instead of
// shipping the 700 KB localities data file to every visitor's browser.
import React from 'react'
import Link from 'next/link'
import { Shield, Mail, Phone, MapPin, ExternalLink, ChevronRight } from 'lucide-react'
import { localities } from '@/app/data/localities'
import { groupLocalitiesByZone } from '@/app/utils/zone-mapper'

export default function Footer() {
    const zones = groupLocalitiesByZone(localities);
    return (
        <footer className="bg-gray-950 text-white py-16 border-t border-gray-900 font-sans">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-5">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-11 h-11 bg-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-900/30 group-hover:bg-green-500 transition-colors">
                                <Shield className="h-6 w-6 text-white" />
                            </div>
                            <span className="font-display text-2xl font-medium tracking-tight text-white">PropertyPass<span className="text-green-500">.in</span></span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Varanasi's leading property verification platform. We bridge the trust gap between buyers and sellers with 100% verified legal documentation.
                        </p>
                        <div className="flex items-center gap-3 pt-1">
                            <a
                                href="https://propertypass.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit PropertyPass"
                                className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-green-600 text-gray-400 hover:text-white transition-colors border border-white/10"
                            >
                                <ExternalLink className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Buy Verified Plots */}
                    <div>
                        <h3 className="text-base font-bold mb-4 text-white uppercase tracking-wider">Buy Verified Plots</h3>
                        <ul className="space-y-2.5 text-gray-400 text-sm">
                            <li>
                                <Link href="/residential-plot-in-varanasi" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Residential Plot in Varanasi
                                </Link>
                            </li>
                            <li>
                                <Link href="/commercial-plot-in-varanasi" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Commercial Plot in Varanasi
                                </Link>
                            </li>
                            <li>
                                <Link href="/vda-approved-plot-in-varanasi" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    VDA Approved Plot in Varanasi
                                </Link>
                            </li>
                            <li>
                                <Link href="/nagar-nigam-plots-in-varanasi" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Nagar Nigam Plots in Varanasi
                                </Link>
                            </li>
                            <li>
                                <Link href="/vda-approved-hub" className="hover:text-green-400 transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    VDA Approved Hub
                                </Link>
                            </li>
                            <li>
                                <Link href="/plots-for-sale-in-sigra-varanasi" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Plots for Sale in Sigra
                                </Link>
                            </li>
                            <li>
                                <Link href="/plots-for-sale-in-lanka-varanasi" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Plots for Sale in Lanka
                                </Link>
                            </li>
                            <li>
                                <Link href="/plots-under-20-lakh-varanasi" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Plots Under 20 Lakhs
                                </Link>
                            </li>
                            <li>
                                <Link href="/plots-under-30-lakh-varanasi" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Plots Under 30 Lakhs
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links & Guides */}
                    <div>
                        <h3 className="text-base font-bold mb-4 text-white uppercase tracking-wider">Quick Links & Guides</h3>
                        <ul className="space-y-2.5 text-gray-400 text-sm">
                            <li>
                                <Link href="/invest-in-land-in-varanasi" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Outstation Land Investment Guide
                                </Link>
                            </li>
                            <li>
                                <Link href="/registry-process-in-varanasi" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Property Registry Process 2026
                                </Link>
                            </li>
                            <li>
                                <Link href="/tools/stamp-duty-calculator" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-gray-300">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Stamp Duty Calculator
                                </Link>
                            </li>
                            <li>
                                <Link href="/varanasi-property-verification" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Verification Hub
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Market Blog & Guides
                                </Link>
                            </li>
                            <li>
                                <Link href="/for-agents#features" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    Verification Features
                                </Link>
                            </li>
                            <li>
                                <Link href="/agent/login" className="hover:text-green-400 transition-colors flex items-center gap-1.5 font-medium text-green-400">
                                    <ChevronRight className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                                    Agent Login &amp; List Property
                                </Link>
                            </li>
                            <li>
                                <Link href="/for-agents#how-it-works" className="hover:text-white transition-colors flex items-center gap-1.5">
                                    <ChevronRight className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    How It Works
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Us */}
                    <div>
                        <h3 className="text-base font-bold mb-4 text-white uppercase tracking-wider">Contact Us</h3>
                        <ul className="space-y-3.5 text-gray-400 text-sm">
                            <li className="flex items-center gap-3">
                                <Mail className="h-4 w-4 text-green-500 flex-shrink-0" />
                                <a href="mailto:helppropertypass@gmail.com" className="hover:text-white transition-colors truncate">
                                    helppropertypass@gmail.com
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-green-500 flex-shrink-0" />
                                <a href="tel:+918400565666" className="hover:text-white transition-colors font-medium">
                                    +91 84005 65666
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                                <span>Varanasi, Uttar Pradesh, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Zone Localities Link Block */}
                <div className="border-t border-gray-900 pt-10 pb-6 mb-8">
                    <h3 className="text-sm font-bold mb-6 text-gray-300 uppercase tracking-widest flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-green-500" /> Areas We Serve in Varanasi
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {Object.entries(zones).map(([zoneName, zoneLocalities]) => (
                            <div key={zoneName}>
                                <h4 className="text-green-500 font-bold mb-3 text-xs uppercase tracking-wider">{zoneName}</h4>
                                <ul className="space-y-2 text-xs text-gray-400">
                                    {zoneLocalities.slice(0, 8).map(loc => (
                                        <li key={loc.slug}>
                                            <Link href={`/plot-verification/${loc.slug}`} className="hover:text-white transition-colors">
                                                {loc.name}
                                            </Link>
                                        </li>
                                    ))}
                                    {zoneLocalities.length > 8 && (
                                        <li>
                                            <Link href={`/varanasi-property-verification#${zoneName.toLowerCase().replace(/\s+/g, '-')}`} className="text-green-500 hover:text-green-400 italic text-xs mt-1 inline-block font-medium">
                                                + {zoneLocalities.length - 8} more areas →
                                            </Link>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Copyright & Legal */}
                <div className="border-t border-gray-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-gray-500 text-xs flex items-center gap-2">
                        <span>© 2026 PropertyPass.</span>
                        <span>|</span>
                        <span>All rights reserved.</span>
                    </div>
                    <div className="flex items-center gap-6 text-xs text-gray-400">
                        <Link href="/about" className="hover:text-white uppercase tracking-wider">About</Link>
                        <Link href="/contact" className="hover:text-white uppercase tracking-wider">Contact</Link>
                        <Link href="/terms" className="hover:text-white uppercase tracking-wider">Terms</Link>
                        <Link href="/privacy" className="hover:text-white uppercase tracking-wider">Privacy</Link>
                        <Link href="/vda-approved-hub" className="font-bold text-green-500 hover:text-green-400 flex items-center gap-1">
                            VDA HUB <Shield className="h-3 w-3" />
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
