'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Shield, LogOut, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        checkUser()
    }, [pathname])

    const checkUser = async () => {
        try {
            const res = await fetch('/api/auth/user')
            if (res.ok) {
                const data = await res.json()
                setUser(data.user)
            }
        } catch (err) {
            console.error('Navbar auth check failed:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleSignOut = async () => {
        try {
            await fetch('/api/auth/signout', { method: 'POST' })
            setUser(null)
            router.push('/')
            router.refresh()
        } catch (err) {
            console.error('Sign out failed:', err)
        }
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2 group transition-transform hover:scale-105">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-100 group-hover:shadow-green-200 transition-all">
                            <Shield className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <span className="text-xl font-bold text-gray-900">PropertyPass</span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/#features" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">Features</Link>
                        <Link href="/vda-approved-hub" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">VDA Hub</Link>
                        <Link href="/#how-it-works" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">How It Works</Link>
                        <Link href="/blog" className="text-sm font-semibold text-gray-600 hover:text-green-600 transition-colors uppercase tracking-wider">Blog</Link>
                    </div>

                    <div className="flex items-center gap-4">
                        {!loading && (
                            user ? (
                                <>
                                    <Link
                                        href="/dashboard"
                                        className={`hidden sm:flex items-center gap-2 text-sm font-bold transition-colors ${pathname === '/dashboard' ? 'text-green-600' : 'text-gray-600 hover:text-green-600'
                                            }`}
                                    >
                                        <LayoutDashboard className="h-4 w-4" />
                                        Dashboard
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold transition-all"
                                        onClick={handleSignOut}
                                    >
                                        <LogOut className="h-4 w-4 mr-2" />
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <Button
                                    className="bg-green-600 hover:bg-green-700 font-bold shadow-lg shadow-green-100 hover:shadow-green-200 transition-all"
                                    onClick={() => window.location.href = '/#auth-section'}
                                >
                                    Get Started
                                </Button>
                            )
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
