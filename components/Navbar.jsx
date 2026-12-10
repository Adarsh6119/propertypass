'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Shield, LogOut, LayoutDashboard, Menu, X, Plus, UserCheck } from 'lucide-react'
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
        { href: '/#featured-plots', label: 'Verified Plots 🏡' },
        { href: '/vda-approved-hub', label: 'VDA Hub' },
        { href: '/guides/circle-rate-varanasi-2026', label: 'Circle Rate 2026' },
        { href: '/tools/stamp-duty-calculator', label: 'Calculator' },
        { href: '/varanasi-property-verification', label: 'Localities' },
        { href: '/blog', label: 'Blog' },
    ]

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="container mx-auto px-4 py-3.5">
                <div className="flex justify-between items-center">
                    {/* Brand Logo */}
                    <Link href="/" className="flex items-center gap-2.5 group transition-transform hover:scale-[1.02]">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-emerald-700 rounded-xl flex items-center justify-center shadow-md shadow-green-200 group-hover:shadow-green-300 transition-all">
                            <Shield className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-extrabold text-gray-900 tracking-tight leading-none">
                                PropertyPass<span className="text-green-600">.in</span>
                            </span>
                            <span className="text-xs text-slate-500 font-semibold mt-0.5">
                                Varanasi Legal Verification
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:flex items-center gap-7">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`text-sm font-semibold transition-colors ${isActive ? 'text-green-600 font-bold' : 'text-slate-700 hover:text-green-600'}`}
                                >
                                    {link.label}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Desktop Auth / Action Buttons */}
                    <div className="hidden md:flex items-center gap-3">
                        {!loading && (
                            user ? (
                                <>
                                    <Link
                                        href="/add-property"
                                        className={`flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl transition-all ${pathname === '/add-property' ? 'bg-green-600 text-white shadow-sm' : 'bg-green-50 text-green-700 hover:bg-green-100 border border-green-200'}`}
                                    >
                                        <Plus className="h-3.5 w-3.5" />
                                        Add Property
                                    </Link>
                                    <Link
                                        href="/dashboard"
                                        className={`flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl transition-all ${pathname === '/dashboard' ? 'bg-green-50 text-green-700 border border-green-200' : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'}`}
                                    >
                                        <LayoutDashboard className="h-4 w-4" />
                                        Dashboard
                                    </Link>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 font-bold transition-all text-xs rounded-xl"
                                        onClick={handleSignOut}
                                    >
                                        <LogOut className="h-3.5 w-3.5 mr-1.5" />
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <Link
                                    href="/agent/login"
                                    className="flex items-center gap-1.5 bg-green-600 hover:bg-green-500 text-white font-black text-xs px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all"
                                >
                                    <UserCheck className="h-3.5 w-3.5" />
                                    Agent Login
                                </Link>
                            )
                        )}
                    </div>

                    {/* Mobile Hamburger Button */}
                    <div className="flex items-center gap-2 md:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 text-gray-700 hover:text-green-600 focus:outline-none"
                            aria-label="Toggle Menu"
                        >
                            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Dropdown Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-3 pb-6 space-y-3 shadow-xl">
                    <div className="flex flex-col space-y-2.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-bold p-2.5 rounded-xl transition-colors ${pathname === link.href ? 'bg-green-50 text-green-700' : 'text-gray-800 hover:bg-gray-50'}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
                        {user ? (
                            <>
                                <Link
                                    href="/add-property"
                                    className="w-full text-center py-2.5 bg-green-600 text-white font-bold rounded-xl text-sm shadow-sm"
                                >
                                    + Add Property
                                </Link>
                                <Link
                                    href="/dashboard"
                                    className="w-full text-center py-2.5 bg-green-50 text-green-700 font-bold rounded-xl text-sm"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={handleSignOut}
                                    className="w-full text-center py-2.5 text-red-600 font-bold border border-red-200 rounded-xl text-sm hover:bg-red-50"
                                >
                                    Sign Out
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/agent/login"
                                className="w-full text-center py-3 bg-green-600 text-white font-black rounded-xl text-sm shadow-md"
                            >
                                Agent Login / Register Property
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    )
}
