'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { ShieldCheck, LogOut, LayoutDashboard, Menu, X, Plus, Phone } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar() {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        checkUser()
        setMobileMenuOpen(false)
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

    const navLinks = [
        { href: '/#featured-plots', label: 'Verified Plots' },
        { href: '/vda-approved-hub', label: 'VDA Hub' },
        { href: '/guides/circle-rate-varanasi-2026', label: 'Circle Rate 2026' },
        { href: '/tools/stamp-duty-calculator', label: 'Calculator' },
        { href: '/varanasi-property-verification', label: 'Localities' },
        { href: '/blog', label: 'Blog' },
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-200">
            <div className="container mx-auto">
                <div className="flex h-[68px] items-center justify-between gap-6">
                    {/* Brand */}
                    <Link href="/" className="flex items-center gap-2.5 shrink-0" aria-label="PropertyPass home">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-700">
                            <ShieldCheck className="h-5 w-5 text-white" strokeWidth={2} />
                        </span>
                        <span className="flex flex-col leading-none">
                            <span className="font-display text-[1.35rem] font-medium tracking-tight text-gray-900">
                                PropertyPass<span className="text-green-600">.in</span>
                            </span>
                            <span className="mt-1 hidden text-[10px] font-medium uppercase text-gray-500 sm:block" style={{ letterSpacing: '0.12em' }}>
                                Varanasi Legal Verification
                            </span>
                        </span>
                    </Link>

                    {/* Desktop links */}
                    <div className="hidden lg:flex items-center gap-5 xl:gap-8">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative whitespace-nowrap py-2 text-sm font-medium transition-colors ${isActive ? 'text-green-700' : 'text-gray-700 hover:text-gray-900'}`}
                                >
                                    {link.label}
                                    {isActive && <span className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-green-600" />}
                                </Link>
                            )
                        })}
                    </div>

                    {/* Desktop actions */}
                    <div className="hidden md:flex items-center gap-3 shrink-0">
                        <a href="tel:+918400565666" className="hidden xl:flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-green-700 transition-colors">
                            <Phone className="h-4 w-4 text-green-600" />
                            +91 84005 65666
                        </a>
                        {!loading && (
                            user ? (
                                <>
                                    <Link
                                        href="/add-property"
                                        className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-green-700 transition-colors"
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                        Add Property
                                    </Link>
                                    <Link
                                        href="/dashboard"
                                        className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${pathname === '/dashboard' ? 'bg-gray-100 text-gray-900' : 'text-gray-700 hover:bg-gray-100'}`}
                                    >
                                        <LayoutDashboard className="h-4 w-4" />
                                        Dashboard
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="rounded-lg border-gray-300 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                                        onClick={handleSignOut}
                                    >
                                        <LogOut className="h-3.5 w-3.5 mr-1.5" />
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <Link
                                    href="/agent/login"
                                    className="rounded-lg border border-gray-900 px-4 py-2 text-xs font-semibold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors"
                                >
                                    Agent Login
                                </Link>
                            )
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden -mr-2 p-2 text-gray-800"
                        aria-label="Toggle Menu"
                        aria-expanded={mobileMenuOpen}
                    >
                        {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden border-t border-gray-200 bg-white px-5 pb-6 pt-2">
                    <div className="flex flex-col divide-y divide-gray-100">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`py-3.5 text-[15px] font-medium ${pathname === link.href ? 'text-green-700' : 'text-gray-900'}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className="mt-4 flex flex-col gap-2.5">
                        <a href="tel:+918400565666" className="pp-btn-outline w-full">
                            <Phone className="h-4 w-4 text-green-600" /> Call +91 84005 65666
                        </a>
                        {user ? (
                            <>
                                <Link href="/add-property" className="pp-btn-primary w-full">Add Property</Link>
                                <Link href="/dashboard" className="pp-btn-outline w-full">Dashboard</Link>
                                <button onClick={handleSignOut} className="pp-btn w-full text-red-600">Sign Out</button>
                            </>
                        ) : (
                            <Link href="/agent/login" className="pp-btn-dark w-full">
                                Agent Login / Register Property
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}
