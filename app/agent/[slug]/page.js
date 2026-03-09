'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import {
    Phone, MessageSquare, MapPin, Building2, CheckCircle2,
    ShieldCheck, Star, ArrowRight, Share2, Award, Users2, Calendar
} from 'lucide-react'
import './portfolio.css'

export default function AgentPortfolioPage() {
    const params = useParams()
    const slug = params.slug
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [callbackForm, setCallbackForm] = useState({ name: '', phone: '' })
    const [formSubmitted, setFormSubmitted] = useState(false)
    const [formLoading, setFormLoading] = useState(false)
    const [shared, setShared] = useState(false)
    const statsRef = useRef(null)
    const [statsVisible, setStatsVisible] = useState(false)

    useEffect(() => {
        fetchPortfolio()

        // Simple AOS-like animation trigger
        const handleScroll = () => {
            const elements = document.querySelectorAll('[data-aos]')
            elements.forEach(el => {
                const rect = el.getBoundingClientRect()
                if (rect.top < window.innerHeight * 0.9) {
                    el.classList.add('aos-animate')
                }
            })
        }
        window.addEventListener('scroll', handleScroll)
        setTimeout(handleScroll, 500) // Initial check
        return () => window.removeEventListener('scroll', handleScroll)
    }, [slug])

    // Intersection observer for stats animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setStatsVisible(true) },
            { threshold: 0.3 }
        )
        if (statsRef.current) observer.observe(statsRef.current)
        return () => observer.disconnect()
    }, [data])

    const fetchPortfolio = async () => {
        try {
            const res = await fetch(`/api/portfolio/${slug}`)
            if (!res.ok) throw new Error('Portfolio not found')
            const json = await res.json()
            setData(json)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleCallback = async (e) => {
        e.preventDefault()
        setFormLoading(true)
        try {
            await fetch('/api/portfolio/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: callbackForm.name,
                    phone: callbackForm.phone,
                    agent_id: slug,
                }),
            })
            setFormSubmitted(true)
        } catch (err) {
            console.error('Form submit error:', err)
        } finally {
            setFormLoading(false)
        }
    }

    const handleShare = async () => {
        const url = window.location.href
        if (navigator.share) {
            try {
                await navigator.share({ title: `${data.agent.name} - Verified Agent | PropertyPass`, url })
            } catch { /* cancelled */ }
        } else {
            navigator.clipboard.writeText(url)
            setShared(true)
            setTimeout(() => setShared(false), 2000)
        }
    }

    const formatPrice = (price) => {
        if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`
        if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`
        return `₹${price?.toLocaleString('en-IN')}`
    }

    if (loading) {
        return (
            <div className="portfolio-page flex items-center justify-center min-h-screen">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                    <p className="text-emerald-500 font-bold animate-pulse">Building Portfolio...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="portfolio-page flex flex-col items-center justify-center min-h-screen text-center px-4">
                <div className="w-24 h-24 bg-slate-900 rounded-3xl flex items-center justify-center mb-6 border border-slate-800">
                    <ShieldCheck className="w-12 h-12 text-slate-700" />
                </div>
                <h2 className="text-3xl font-black mb-2">Portfolio Not Found</h2>
                <p className="text-slate-500 max-w-sm">This agent profile is currently unavailable or has not been set up yet.</p>
                <button onClick={() => window.location.href = '/'} className="mt-8 text-emerald-500 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    Back to PropertyPass <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        )
    }

    const { portfolio, agent, properties } = data
    const specialtiesList = portfolio.specialties ? portfolio.specialties.split(',').map(s => s.trim()) : []
    const verifiedCount = properties?.length || 0
    const trustScore = 98

    return (
        <div className="portfolio-page pb-32">
            {/* ─── Fixed Header ─── */}
            <header className="portfolio-header">
                <div className="portfolio-header-inner">
                    <div className="portfolio-header-left">
                        <h1 className="portfolio-header-name">{agent.name}</h1>
                        <span className="portfolio-verified-badge">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="hidden sm:inline">PropertyPass</span> Verified
                        </span>
                    </div>
                    <button className="portfolio-share-btn flex items-center gap-2" onClick={handleShare}>
                        <Share2 className="w-4 h-4" />
                        <span>{shared ? 'Copied!' : 'Share'}</span>
                    </button>
                </div>
            </header>

            {/* ─── Hero Section ─── */}
            <section className="portfolio-hero">
                <div className="portfolio-hero-inner">
                    <div className="portfolio-hero-photo-container" data-aos>
                        <div className="portfolio-hero-photo">
                            {portfolio.profile_photo ? (
                                <img src={portfolio.profile_photo} alt={agent.name} />
                            ) : (
                                <div className="portfolio-hero-photo-placeholder">
                                    {agent.name?.charAt(0)?.toUpperCase() || 'A'}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="portfolio-hero-info" data-aos>
                        <h2 className="portfolio-hero-name">{agent.name}</h2>
                        {portfolio.firm_name && (
                            <p className="portfolio-hero-firm">
                                <Building2 className="w-5 h-5" />
                                {portfolio.firm_name}
                            </p>
                        )}

                        {specialtiesList.length > 0 && (
                            <div className="portfolio-hero-spec-tags">
                                {specialtiesList.map((area, i) => (
                                    <span key={i} className="portfolio-spec-tag">{area}</span>
                                ))}
                            </div>
                        )}

                        {portfolio.bio && <p className="portfolio-hero-bio">{portfolio.bio}</p>}
                    </div>

                    <div className="portfolio-trust-meter" data-aos>
                        <div className="portfolio-trust-score">
                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="8" fill="none" className="text-slate-800" />
                                <circle
                                    cx="50" cy="50" r="45"
                                    stroke="currentColor" strokeWidth="8" fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray={`${2 * Math.PI * 45 * trustScore / 100} ${2 * Math.PI * 45}`}
                                    transform="rotate(-90 50 50)"
                                    className="text-emerald-500 transition-all duration-1000"
                                />
                            </svg>
                            <div className="portfolio-trust-inner">
                                <span className="portfolio-trust-number">{trustScore}%</span>
                                <span className="portfolio-trust-label">Trust</span>
                            </div>
                        </div>
                        <div className="text-left">
                            <h4 className="font-bold text-white flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                Background Verified
                            </h4>
                            <p className="text-xs text-slate-500">Legal documents & identity cleared.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Stats Section ─── */}
            <section className="portfolio-stats" ref={statsRef}>
                <div className="portfolio-stat" data-aos>
                    <span className={`portfolio-stat-number ${statsVisible ? 'animate' : ''}`}>
                        {verifiedCount}+
                    </span>
                    <span className="portfolio-stat-label">Verified Listings</span>
                </div>
                <div className="portfolio-stat" data-aos>
                    <span className={`portfolio-stat-number ${statsVisible ? 'animate' : ''}`}>
                        {portfolio.happy_buyers || 0}+
                    </span>
                    <span className="portfolio-stat-label">Happy Clients</span>
                </div>
                <div className="portfolio-stat" data-aos>
                    <span className={`portfolio-stat-number ${statsVisible ? 'animate' : ''}`}>
                        {portfolio.years_experience || 0}
                    </span>
                    <span className="portfolio-stat-label">Years Experience</span>
                </div>
            </section>

            {/* ─── Properties Grid ─── */}
            {properties && properties.length > 0 && (
                <section className="portfolio-listings">
                    <h2 className="portfolio-section-title" data-aos>
                        <Award className="w-10 h-10 text-emerald-500" />
                        Verified Listings
                    </h2>
                    <div className="portfolio-listings-grid">
                        {properties.map((prop, i) => (
                            <div key={prop.id} className="portfolio-listing-card" data-aos>
                                <div className="portfolio-listing-img-wrapper">
                                    <div className="portfolio-listing-verified-badge">
                                        <ShieldCheck className="w-4 h-4" />
                                        <span>LEGAL VERIFIED</span>
                                    </div>
                                    <img src={prop.image || "https://images.unsplash.com/photo-1592595894519-02313a2019d6?w=800"} alt={prop.title} />
                                </div>
                                <div className="portfolio-listing-body">
                                    <h3 className="portfolio-listing-title line-clamp-1">{prop.title}</h3>
                                    <p className="portfolio-listing-price">{formatPrice(prop.price)}</p>
                                    <div className="portfolio-listing-details">
                                        <div>
                                            <span className="portfolio-listing-detail-label">Size</span>
                                            <span className="portfolio-listing-detail-value">{prop.size || 'N/A'}</span>
                                        </div>
                                        <div>
                                            <span className="portfolio-listing-detail-label">Location</span>
                                            <span className="portfolio-listing-detail-value line-clamp-1 flex items-center gap-1">
                                                <MapPin className="w-3 h-3 text-emerald-500" />
                                                {prop.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ─── Callback Section ─── */}
            <section className="max-w-4xl mx-auto px-6 mt-20" data-aos>
                <div className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[2.5rem] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 blur-[100px] pointer-events-none" />

                    <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black mb-4">Interested in a Property?</h2>
                            <p className="text-slate-400 mb-8">Leave your name and number. <b>{agent.name}</b> will give you a call within 24 hours to discuss your requirements.</p>

                            <div className="space-y-4">
                                <div className="flex items-center gap-4 text-emerald-500 font-bold">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    Direct Agent Contact
                                </div>
                                <div className="flex items-center gap-4 text-emerald-500 font-bold">
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                                        <CheckCircle2 className="w-5 h-5" />
                                    </div>
                                    Verified Documentation
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-950 p-6 rounded-3xl border border-slate-800/50">
                            {formSubmitted ? (
                                <div className="text-center py-10">
                                    <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                                        <CheckCircle2 className="w-8 h-8 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Request Sent!</h3>
                                    <p className="text-slate-500">The agent has been notified and will call you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleCallback} className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Your Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            value={callbackForm.name}
                                            onChange={(e) => setCallbackForm({ ...callbackForm, name: e.target.value })}
                                            required
                                            className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all text-white"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase ml-1">Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+91 98765 43210"
                                            value={callbackForm.phone}
                                            onChange={(e) => setCallbackForm({ ...callbackForm, phone: e.target.value })}
                                            required
                                            className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-4 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all text-white"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={formLoading}
                                        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-800 text-white font-black p-5 rounded-2xl transition-all shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2"
                                    >
                                        {formLoading ? 'Processing...' : (
                                            <>Request A Callback <ArrowRight className="w-5 h-5" /></>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ─── Floating Actions (Mobile) ─── */}
            <div className="portfolio-contact-float">
                <a href={`tel:${agent.phone || portfolio.whatsapp}`} className="portfolio-float-btn portfolio-float-call">
                    <Phone className="w-5 h-5" />
                    <span>Call Agent</span>
                </a>
                <a
                    href={`https://wa.me/${portfolio.whatsapp || agent.phone}?text=Hi%20${encodeURIComponent(agent.name)}%2C%20I%20found%20your%20profile%20on%20PropertyPass.%20I%20am%20interested%20in%20buying%20a%20property.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-float-btn portfolio-float-wa"
                >
                    <MessageSquare className="w-5 h-5" />
                    <span>WhatsApp</span>
                </a>
            </div>

            {/* ─── Footer ─── */}
            <footer className="mt-32 pt-20 pb-10 border-t border-slate-900">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-2xl font-black text-white">PropertyPass</span>
                    </div>
                    <p className="text-slate-500 max-w-lg mx-auto mb-10 text-sm">PropertyPass verifies property documents and agent track records to ensure a safe real estate experience in Varanasi.</p>
                    <div className="flex flex-wrap justify-center gap-8 mb-10 text-xs font-bold text-slate-400 uppercase tracking-widest">
                        <span>Legal Verification</span>
                        <span>Title Search</span>
                        <span>Direct Inventory</span>
                        <span>Agent Portfolios</span>
                    </div>
                    <p className="text-slate-700 text-[10px] uppercase font-bold tracking-[0.2em]">© {new Date().getFullYear()} PropertyPass.in • Varanasi's Most Trusted Network</p>
                </div>
            </footer>
        </div>
    )
}
