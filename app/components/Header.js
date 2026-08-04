'use client'

import React from 'react'
import Link from 'next/link'
import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 group transition-transform hover:scale-105">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-100 group-hover:shadow-green-200 transition-all">
                            <Shield className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <span className="text-xl font-bold text-gray-900">PropertyPass.in</span>
                        </div>
                    </Link>
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/#features" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">Features</Link>
                        <Link href="/vda-approved-hub" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">VDA Hub</Link>
                        <Link href="/tools/stamp-duty-calculator" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">Stamp Duty Calculator</Link>
                        <Link href="/#how-it-works" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">How It Works</Link>
                        <Link href="/blog" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">Blog</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Button className="bg-green-600 hover:bg-green-700 font-bold shadow-lg shadow-green-100 hover:shadow-green-200 transition-all" onClick={() => window.location.href = '/#auth-section'}>
                            Get Started
                        </Button>
                    </div>
                </div>
            </div>
        </nav>
    )
}
