'use client'

import { Shield } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.href = '/'}>
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                            <Shield className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <span className="text-xl font-bold text-gray-900">PropertyPass</span>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-6">
                        <a href="/#features" className="text-gray-600 hover:text-green-600 transition-colors">Features</a>
                        <a href="/#how-it-works" className="text-gray-600 hover:text-green-600 transition-colors">How It Works</a>
                        <a href="/#reviews" className="text-gray-600 hover:text-green-600 transition-colors">Reviews</a>
                        <a href="/blog" className="text-gray-600 hover:text-green-600 transition-colors">Blog</a>
                        <a href="/#pricing" className="text-gray-600 hover:text-green-600 transition-colors">Pricing</a>
                    </div>
                    <Button className="bg-green-600 hover:bg-green-700" onClick={() => window.location.href = '/#auth-section'}>
                        Get Started
                    </Button>
                </div>
            </div>
        </nav>
    )
}
