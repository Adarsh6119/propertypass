'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
    Phone, MessageSquare, MapPin, Building2, CheckCircle2,
    ShieldCheck, Star, ArrowRight, Share2, Award, Users2, Calendar,
    FileCheck, Briefcase
} from 'lucide-react'
import { getDefaultPropertyImage } from '@/lib/utils'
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
                    <div className="w-12 h-12 border-4 border-green-600/20 border-t-green-600 rounded-full animate-spin" />
                    <p className="text-green-600 font-bold animate-pulse">Building Portfolio...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="portfolio-page flex flex-col items-center justify-center min-h-screen text-center px-4">
                <div className="w-24 h-24 bg-gray-50 rounded-3xl flex items-center justify-center mb-6 border border-gray-200">
                    <ShieldCheck className="w-12 h-12 text-gray-400" />
                </div>
                <h2 className="text-3xl font-black mb-2 text-gray-900">Portfolio Not Found</h2>
                <p className="text-gray-500 max-w-sm">This agent profile is currently unavailable or has not been set up yet.</p>
                <button onClick={() => window.location.href = '/'} className="mt-8 text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                    Back to PropertyPass <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        )
    }

    const { portfolio, agent, properties } = data
    const specialtiesList = portfolio.specialties ? portfolio.specialties.split(',').map(s => s.trim()) : []
    const verifiedCount = properties?.length || 0

    return (
        <div className="portfolio-page">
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

                        {/* Simplified Trust Badge (no SVG rings) */}
                        <div className="flex justify-center mt-4">
                            <div className="portfolio-verified-card">
                                <div className="portfolio-verified-card-icon">
                                    <ShieldCheck className="w-6 h-6" />
                                </div>
                                <div className="portfolio-verified-card-text text-left">
                                    <h4>Background Verified</h4>
                                    <p>Legal identity cleared.</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Action Buttons */}
                        <div className="portfolio-hero-actions">
                            {(portfolio.whatsapp || agent.phone) && (
                                <a
                                    href={`https://wa.me/${portfolio.whatsapp || agent.phone}?text=Hi%20${encodeURIComponent(agent.name)}%2C%20I%20found%20your%20profile%20on%20PropertyPass.%20I%20am%20interested%20in%20buying%20a%20property.`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="portfolio-hero-action-btn wa-btn"
                                >
                                    <MessageSquare className="w-4 h-4" />
                                    WhatsApp Me
                                </a>
                            )}
                            {(agent.phone || portfolio.whatsapp) && (
                                <a
                                    href={`tel:${agent.phone || portfolio.whatsapp}`}
                                    className="portfolio-hero-action-btn call-btn"
                                >
                                    <Phone className="w-4 h-4" />
                                    Call Now
                                </a>
                            )}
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

            {/* ─── Why Choose Me ─── */}
            <section className="portfolio-why-section">
                <h2 className="portfolio-why-title" data-aos>
                    <Star className="w-8 h-8 text-green-600" />
                    Why Choose {agent.name?.split(' ')[0] || 'This Agent'}
                </h2>
                <div className="portfolio-why-grid">
                    <div className="portfolio-why-card" data-aos>
                        <div className="portfolio-why-card-icon">
                            <ShieldCheck className="w-6 h-6" />
                        </div>
                        <h4>Background Verified</h4>
                        <p>Identity & legal credentials verified by PropertyPass.</p>
                    </div>
                    <div className="portfolio-why-card" data-aos>
                        <div className="portfolio-why-card-icon">
                            <FileCheck className="w-6 h-6" />
                        </div>
                        <h4>Document Verified Listings</h4>
                        <p>All listed properties have legally verified documents.</p>
                    </div>
                    <div className="portfolio-why-card" data-aos>
                        <div className="portfolio-why-card-icon">
                            <Briefcase className="w-6 h-6" />
                        </div>
                        <h4>Direct Agent Contact</h4>
                        <p>No middlemen — deal directly with the verified agent.</p>
                    </div>
                </div>
            </section>

            {/* ─── Office Location ─── */}
            {portfolio.office_address && (
                <section className="portfolio-location" data-aos>
                    <div className="portfolio-location-card">
                        <div className="portfolio-location-icon">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <div className="portfolio-location-info">
                            <h4>Office Location</h4>
                            <p>{portfolio.office_address}</p>
                        </div>
                    </div>
                </section>
            )}

            {/* ─── Testimonials ─── */}
            {portfolio.testimonials && portfolio.testimonials.filter(t => t.name && t.text).length > 0 && (
                <section className="portfolio-testimonials">
                    <h2 className="portfolio-testimonials-title" data-aos>
                        <Users2 className="w-8 h-8 text-green-600" />
                        What Clients Say
                    </h2>
                    <div className="portfolio-testimonials-grid">
                        {portfolio.testimonials.filter(t => t.name && t.text).map((t, i) => (
                            <div key={i} className="portfolio-testimonial-card" data-aos>
                                <span className="portfolio-testimonial-quote">”</span>
                                <p className="portfolio-testimonial-text">{t.text}</p>
                                <div className="portfolio-testimonial-author">
                                    <div className="portfolio-testimonial-avatar">
                                        {t.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="portfolio-testimonial-name">{t.name}</div>
                                        <div className="portfolio-testimonial-label">Verified Client</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* ─── Properties Grid ─── */}
            {properties && properties.length > 0 && (
                <section className="portfolio-listings">
                    <h2 className="portfolio-section-title" data-aos>
                        <Award className="w-8 h-8 text-green-600" />
                        Verified Listings
                    </h2>
                    <div className="portfolio-listings-grid">
                        {properties.map((prop, i) => (
                            <Link key={prop.id} href={`/property/${prop.id}`} className="portfolio-listing-card block" data-aos>
                                <div className="portfolio-listing-img-wrapper">
                                    <div className="portfolio-listing-verified-badge">
                                        <ShieldCheck className="w-4 h-4" />
                                        <span>LEGAL VERIFIED</span>
                                    </div>
                                    <img src={prop.photos?.[0] || getDefaultPropertyImage(prop.locality)} alt={prop.title} />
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
                                                <MapPin className="w-3 h-3 text-green-600 font-bold" />
                                                {prop.location}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* ─── Callback Section ─── */}
            <section className="portfolio-callback" data-aos>
                <div className="portfolio-callback-card">
                    <div className="portfolio-callback-grid">
                        <div>
                            <h2 className="portfolio-callback-title">Interested in a Property?</h2>
                            <p className="portfolio-callback-desc">Leave your name and number. <b>{agent.name}</b> will give you a call within 24 hours to discuss your requirements.</p>

                            <div className="portfolio-callback-features">
                                <div className="portfolio-callback-feature">
                                    <div className="portfolio-callback-feature-icon">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    Direct Agent Contact
                                </div>
                                <div className="portfolio-callback-feature">
                                    <div className="portfolio-callback-feature-icon">
                                        <ShieldCheck className="w-4 h-4" />
                                    </div>
                                    Verified Documentation
                                </div>
                            </div>
                        </div>

                        <div>
                            {formSubmitted ? (
                                <div className="portfolio-callback-success">
                                    <div className="portfolio-callback-success-icon">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                    <h3>Request Sent!</h3>
                                    <p>The agent has been notified and will call you soon.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleCallback} className="portfolio-callback-form">
                                    <div>
                                        <label>Your Full Name</label>
                                        <input
                                            type="text"
                                            placeholder="John Doe"
                                            value={callbackForm.name}
                                            onChange={(e) => setCallbackForm({ ...callbackForm, name: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label>Phone Number</label>
                                        <input
                                            type="tel"
                                            placeholder="+91 98765 43210"
                                            value={callbackForm.phone}
                                            onChange={(e) => setCallbackForm({ ...callbackForm, phone: e.target.value })}
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={formLoading}
                                        className="portfolio-callback-submit"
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
                    <Phone className="w-4 h-4" />
                    <span>Call Agent</span>
                </a>
                <a
                    href={`https://wa.me/${portfolio.whatsapp || agent.phone}?text=Hi%20${encodeURIComponent(agent.name)}%2C%20I%20found%20your%20profile%20on%20PropertyPass.%20I%20am%20interested%20in%20buying%20a%20property.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="portfolio-float-btn portfolio-float-wa"
                >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                </a>
            </div>

            {/* ─── Footer ─── */}
            <footer className="portfolio-footer">
                <div className="portfolio-footer-brand">
                    <div className="portfolio-footer-brand-icon">
                        <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span>PropertyPass</span>
                </div>
                <p className="portfolio-footer-desc">PropertyPass verifies property documents and agent track records to ensure a safe real estate experience in Varanasi.</p>
                <div className="portfolio-footer-tags">
                    <span>Legal Verification</span>
                    <span>Title Search</span>
                    <span>Direct Inventory</span>
                    <span>Agent Portfolios</span>
                </div>
                <p className="portfolio-footer-copy">© {new Date().getFullYear()} PropertyPass.in • Varanasi's Most Trusted Network</p>
            </footer>
        </div>
    )
}
