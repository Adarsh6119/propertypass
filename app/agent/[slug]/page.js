'use client'

import { useState, useEffect, useRef } from 'react'
import { useParams } from 'next/navigation'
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
                await navigator.share({ title: `${data.agent.name} - Verified Agent`, url })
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
            <div className="portfolio-loading">
                <div className="portfolio-spinner" />
                <p>Loading portfolio...</p>
            </div>
        )
    }

    if (error) {
        return (
            <div className="portfolio-loading">
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
                <h2>Portfolio Not Found</h2>
                <p style={{ color: '#94a3b8' }}>This agent hasn't created a portfolio yet.</p>
            </div>
        )
    }

    const { portfolio, agent, properties } = data
    const specialtiesList = portfolio.specialties ? portfolio.specialties.split(',').map(s => s.trim()) : []
    const verifiedCount = properties?.length || 0
    const trustScore = 98

    return (
        <>
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
            </head>

            <div className="portfolio-page">
                {/* ─── Sticky Header ─── */}
                <header className="portfolio-header">
                    <div className="portfolio-header-inner">
                        <div className="portfolio-header-left">
                            <h1 className="portfolio-header-name">{agent.name}</h1>
                            <span className="portfolio-verified-badge">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                                PropertyPass VERIFIED
                            </span>
                        </div>
                        <button className="portfolio-share-btn" onClick={handleShare}>
                            {shared ? '✓ Copied!' : '↗ Share Profile'}
                        </button>
                    </div>
                </header>

                {/* ─── Hero Section ─── */}
                <section className="portfolio-hero">
                    <div className="portfolio-hero-inner">
                        <div className="portfolio-hero-photo">
                            {portfolio.profile_photo ? (
                                <img src={portfolio.profile_photo} alt={agent.name} />
                            ) : (
                                <div className="portfolio-hero-photo-placeholder">
                                    {agent.name?.charAt(0)?.toUpperCase() || 'A'}
                                </div>
                            )}
                        </div>
                        <div className="portfolio-hero-info">
                            <h2 className="portfolio-hero-name">{agent.name}</h2>
                            {portfolio.firm_name && (
                                <p className="portfolio-hero-firm">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" /><path d="M19 21V9a2 2 0 0 0-2-2h-2" /><rect x="6" y="5" width="2" height="2" /><rect x="10" y="5" width="2" height="2" /><rect x="6" y="9" width="2" height="2" /><rect x="10" y="9" width="2" height="2" /><rect x="6" y="13" width="2" height="2" /><rect x="10" y="13" width="2" height="2" /></svg>
                                    {portfolio.firm_name}
                                </p>
                            )}
                            {specialtiesList.length > 0 && (
                                <div className="portfolio-hero-specialties">
                                    <span className="portfolio-hero-spec-label">Specialist in:</span>
                                    <div className="portfolio-hero-spec-tags">
                                        {specialtiesList.map((area, i) => (
                                            <span key={i} className="portfolio-spec-tag">{area}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {portfolio.bio && <p className="portfolio-hero-bio">{portfolio.bio}</p>}
                        </div>
                        <div className="portfolio-trust-score">
                            <svg className="portfolio-trust-ring" viewBox="0 0 120 120">
                                <circle cx="60" cy="60" r="52" stroke="#1a237e" strokeWidth="8" fill="none" opacity="0.15" />
                                <circle
                                    cx="60" cy="60" r="52"
                                    stroke="#ffd700"
                                    strokeWidth="8"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeDasharray={`${2 * Math.PI * 52 * trustScore / 100} ${2 * Math.PI * 52}`}
                                    transform="rotate(-90 60 60)"
                                    className="portfolio-trust-ring-progress"
                                />
                            </svg>
                            <div className="portfolio-trust-inner">
                                <span className="portfolio-trust-number">{trustScore}%</span>
                                <span className="portfolio-trust-label">Trust Score</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ─── Quick Action Bar ─── */}
                <section className="portfolio-actions">
                    <a href={`tel:${agent.phone || portfolio.whatsapp}`} className="portfolio-action-btn portfolio-action-call">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                        Call Now
                    </a>
                    <a
                        href={`https://wa.me/${portfolio.whatsapp || agent.phone}?text=Hi%20${encodeURIComponent(agent.name)}%2C%20I%20found%20your%20profile%20on%20PropertyPass.%20I%20am%20interested%20in%20buying%20a%20property.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="portfolio-action-btn portfolio-action-whatsapp"
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                        WhatsApp Inquiry
                    </a>
                    {portfolio.office_address && (
                        <a
                            href={`https://maps.google.com/?q=${encodeURIComponent(portfolio.office_address + ', Varanasi')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="portfolio-action-btn portfolio-action-location"
                        >
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                            Get Office Location
                        </a>
                    )}
                </section>

                {/* ─── Stats Counter ─── */}
                <section className="portfolio-stats" ref={statsRef}>
                    <div className="portfolio-stat">
                        <span className={`portfolio-stat-number ${statsVisible ? 'animate' : ''}`}>
                            {verifiedCount}+
                        </span>
                        <span className="portfolio-stat-label">Verified Properties</span>
                    </div>
                    <div className="portfolio-stat">
                        <span className={`portfolio-stat-number ${statsVisible ? 'animate' : ''}`}>
                            {portfolio.happy_buyers || 0}+
                        </span>
                        <span className="portfolio-stat-label">Happy Buyers</span>
                    </div>
                    <div className="portfolio-stat">
                        <span className={`portfolio-stat-number ${statsVisible ? 'animate' : ''}`}>
                            {portfolio.years_experience || 0}
                        </span>
                        <span className="portfolio-stat-label">Years Experience</span>
                    </div>
                </section>

                {/* ─── Verified Listings Grid ─── */}
                {properties && properties.length > 0 && (
                    <section className="portfolio-listings">
                        <h2 className="portfolio-section-title">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16" /><path d="M19 21V9a2 2 0 0 0-2-2h-2" /></svg>
                            Verified Listings
                        </h2>
                        <div className="portfolio-listings-grid">
                            {properties.map((prop) => (
                                <div key={prop.id} className="portfolio-listing-card">
                                    <div className="portfolio-listing-verified-strip">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12" />
                                        </svg>
                                        Legal Docs Verified
                                    </div>
                                    <div className="portfolio-listing-body">
                                        <h3 className="portfolio-listing-title">{prop.title}</h3>
                                        <div className="portfolio-listing-details">
                                            <div className="portfolio-listing-detail">
                                                <span className="portfolio-listing-detail-label">Price</span>
                                                <span className="portfolio-listing-detail-value portfolio-listing-price">
                                                    {formatPrice(prop.price)}
                                                </span>
                                            </div>
                                            {prop.size && (
                                                <div className="portfolio-listing-detail">
                                                    <span className="portfolio-listing-detail-label">Area</span>
                                                    <span className="portfolio-listing-detail-value">{prop.size}</span>
                                                </div>
                                            )}
                                            <div className="portfolio-listing-detail">
                                                <span className="portfolio-listing-detail-label">Location</span>
                                                <span className="portfolio-listing-detail-value">
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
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

                {/* ─── Request Callback ─── */}
                <section className="portfolio-callback">
                    <div className="portfolio-callback-inner">
                        <h2 className="portfolio-section-title portfolio-section-title-light">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72" /></svg>
                            Request Callback
                        </h2>
                        <p className="portfolio-callback-desc">Leave your details and {agent.name} will call you back within 24 hours.</p>

                        {formSubmitted ? (
                            <div className="portfolio-callback-success">
                                <div className="portfolio-callback-success-icon">✓</div>
                                <h3>Request Submitted!</h3>
                                <p>{agent.name} will contact you soon.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleCallback} className="portfolio-callback-form">
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    value={callbackForm.name}
                                    onChange={(e) => setCallbackForm({ ...callbackForm, name: e.target.value })}
                                    required
                                    className="portfolio-callback-input"
                                />
                                <input
                                    type="tel"
                                    placeholder="Phone Number"
                                    value={callbackForm.phone}
                                    onChange={(e) => setCallbackForm({ ...callbackForm, phone: e.target.value })}
                                    required
                                    className="portfolio-callback-input"
                                />
                                <button type="submit" disabled={formLoading} className="portfolio-callback-submit">
                                    {formLoading ? 'Submitting...' : 'Request Callback'}
                                </button>
                            </form>
                        )}
                    </div>
                </section>

                {/* ─── Client Testimonials ─── */}
                {portfolio.testimonials && portfolio.testimonials.length > 0 && (
                    <section className="portfolio-testimonials">
                        <h2 className="portfolio-section-title">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                            What Clients Say
                        </h2>
                        <div className="portfolio-testimonials-grid">
                            {portfolio.testimonials.map((t, i) => (
                                <div key={i} className="portfolio-testimonial-card">
                                    <div className="portfolio-testimonial-quote">"</div>
                                    <p className="portfolio-testimonial-text">{t.text}</p>
                                    <div className="portfolio-testimonial-author">
                                        <div className="portfolio-testimonial-avatar">
                                            {t.name?.charAt(0)?.toUpperCase() || '?'}
                                        </div>
                                        <div>
                                            <p className="portfolio-testimonial-name">{t.name}</p>
                                            <p className="portfolio-testimonial-loc">Varanasi</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* ─── Footer ─── */}
                <footer className="portfolio-footer">
                    <div className="portfolio-footer-inner">
                        <div className="portfolio-footer-brand">
                            <div className="portfolio-footer-shield">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <span className="portfolio-footer-logo">PropertyPass</span>
                        </div>
                        <p className="portfolio-footer-tagline">This Agent is monitored for transparency.</p>
                        <p className="portfolio-footer-copy">© {new Date().getFullYear()} PropertyPass.in — Verified Real Estate, Varanasi</p>
                    </div>
                </footer>
            </div>
        </>
    )
}
