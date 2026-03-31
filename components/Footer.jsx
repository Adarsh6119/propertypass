'use client'

import React from 'react'
import Link from 'next/link'
import { Shield, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-white py-12 border-t border-gray-900">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center shadow-xl shadow-green-900/20 group-hover:bg-green-500 transition-colors">
                                <Shield className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold tracking-tight">PropertyPass</span>
                        </Link>
                        <p className="text-gray-400 text-xs leading-relaxed max-w-xs">
                            Varanasi's leading property verification platform. Bridging the trust gap with 100% verified legal documentation.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold mb-4 text-green-500 uppercase tracking-wider">Verified Localities</h4>
                        <ul className="space-y-2 text-gray-400 text-xs">
                            <li><Link href="/vda-approved-hub" className="hover:text-white flex items-center gap-1.5 underline decoration-green-600/30 underline-offset-4">VDA Approved Hub</Link></li>
                            <li><Link href="/plot-verification/sigra-varanasi" className="hover:text-white">Sigra & Lanka</Link></li>
                            <li><Link href="/plot-verification/shivpur-varanasi" className="hover:text-white">Shivpur & Sarnath</Link></li>
                            <li><Link href="/plot-verification/rohania-varanasi" className="hover:text-white">Rohania & Pindra</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold mb-4 uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400 text-xs">
                            <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                            <li><Link href="/blog" className="hover:text-white">Market Blog</Link></li>
                            <li><Link href="/#pricing" className="hover:text-white">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-sm font-bold mb-4 uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-2 text-gray-400 text-xs">
                            <li className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-green-500" />
                                <a href="mailto:support@propertypass.in">support@propertypass.in</a>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-green-500" />
                                <a href="tel:+918400565666">+91 84005 65666</a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="h-4 w-4 text-green-500" />
                                <span>Varanasi, UP</span>
                            </li>
                        </ul>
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
