'use client'

import { useState } from 'react'
import { CheckCircle2, Phone, Mail, User, ChevronDown, MessageCircle, Shield, Loader2, Sparkles, X } from 'lucide-react'

const WHATSAPP_NUMBER = '918400565666' // PropertyPass WhatsApp number

const SIZE_BUDGET_OPTIONS = [
    'Under ₹30 Lakh | Small Plot / Budget',
    '₹30 Lakh – ₹50 Lakh | VDA Approved Plot',
    '₹50 Lakh – ₹1 Cr | Residential Plot / House',
    'Above ₹1 Cr | Premium / Commercial',
    'Any size – Need Investment Advice',
]

export default function BuyerLeadForm({ localityName = 'Varanasi', variant = 'full', onClose }) {
    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        whatsapp: '',
        email: '',
        sizeBudget: SIZE_BUDGET_OPTIONS[1],
        requirement: '',
        wantsSiteVisit: true,
    })
    const [sameAsMobile, setSameAsMobile] = useState(true)
    const [loading, setLoading] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (field, value) => {
        setFormData(prev => {
            const updated = { ...prev, [field]: value }
            if (field === 'mobile' && sameAsMobile) {
                updated.whatsapp = value
            }
            return updated
        })
    }

    const handleSameAsMobile = (checked) => {
        setSameAsMobile(checked)
        if (checked) {
            setFormData(prev => ({ ...prev, whatsapp: prev.mobile }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!formData.fullName.trim()) { setError('Please enter your full name'); return }
        if (!formData.mobile.trim() || formData.mobile.length < 10) { setError('Please enter a valid mobile number'); return }

        setLoading(true)

        try {
            const res = await fetch('/api/buyer-leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    whatsapp: sameAsMobile ? formData.mobile : formData.whatsapp,
                    locality: localityName,
                }),
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data.error || 'Something went wrong')

            setSubmitted(true)

            // Open WhatsApp with pre-filled message
            const message = encodeURIComponent(
                `Hi PropertyPass, I'm looking for verified plots in ${localityName}. My Budget: ${formData.sizeBudget}. Name: ${formData.fullName}`
            )
            setTimeout(() => {
                window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank')
            }, 1200)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    // Success State
    if (submitted) {
        return (
            <div className={`text-center space-y-4 py-8 px-6 bg-white rounded-3xl border border-green-200 shadow-xl ${variant === 'modal' ? 'p-6' : ''}`}>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                    Thank You, {formData.fullName}! 🎉
                </h3>
                <p className="text-sm text-gray-600">
                    Our Varanasi property expert will contact you on WhatsApp in <span className="font-bold text-green-600">10-15 minutes</span> with verified plot details.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-xs font-semibold text-green-700 flex items-center justify-center gap-2">
                    <MessageCircle className="h-4 w-4" /> Opening WhatsApp...
                </div>
                {onClose && (
                    <button onClick={onClose} className="mt-4 text-xs text-gray-400 underline font-medium">
                        Close Window
                    </button>
                )}
            </div>
        )
    }

    // COMPACT / HERO VARIANT (HIGH CONVERSION)
    if (variant === 'compact' || variant === 'hero') {
        return (
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-2xl shadow-green-900/10 border-2 border-green-500/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gradient-to-l from-green-600 to-emerald-600 text-white text-[10px] uppercase font-black px-4 py-1.5 rounded-bl-2xl tracking-widest flex items-center gap-1 shadow-md">
                    <Sparkles className="h-3 w-3" /> 100% Free Help
                </div>

                <div className="space-y-1 mb-5 pr-20">
                    <h3 className="text-lg font-black text-gray-900 tracking-tight leading-snug">
                        Get VDA Approved Plots in <span className="text-green-600">{localityName}</span>
                    </h3>
                    <p className="text-xs text-gray-500 font-medium">
                        Direct builder listings & free title verification support
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Your Full Name *</label>
                        <div className="relative">
                            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Enter full name"
                                className="w-full pl-10 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none text-gray-900 font-medium"
                                value={formData.fullName}
                                onChange={(e) => handleChange('fullName', e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Mobile Number */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number (WhatsApp) *</label>
                        <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">🇮🇳 +91</span>
                            <input
                                type="tel"
                                placeholder="9876543210"
                                maxLength={10}
                                className="w-full pl-16 pr-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none text-gray-900 font-medium"
                                value={formData.mobile}
                                onChange={(e) => handleChange('mobile', e.target.value.replace(/\D/g, ''))}
                                required
                            />
                        </div>
                    </div>

                    {/* Size & Budget */}
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Budget / Requirement</label>
                        <div className="relative">
                            <select
                                className="w-full px-3 py-2.5 text-xs border border-gray-200 rounded-xl focus:border-green-500 outline-none text-gray-900 font-bold bg-white appearance-none cursor-pointer"
                                value={formData.sizeBudget}
                                onChange={(e) => handleChange('sizeBudget', e.target.value)}
                            >
                                {SIZE_BUDGET_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Site Visit Checkbox */}
                    <label className="flex items-center gap-2 cursor-pointer select-none py-1">
                        <input
                            type="checkbox"
                            checked={formData.wantsSiteVisit}
                            onChange={(e) => handleChange('wantsSiteVisit', e.target.checked)}
                            className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                        />
                        <span className="text-xs text-gray-600 font-semibold">Include FREE Site Visit & Legal Check</span>
                    </label>

                    {error && <p className="text-xs text-red-500 font-bold">{error}</p>}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-black py-3 px-4 rounded-xl text-sm shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
                            </>
                        ) : (
                            <>
                                <MessageCircle className="h-4 w-4 fill-current" /> Get Free Plot List & Call →
                            </>
                        )}
                    </button>

                    <div className="flex items-center justify-center gap-3 text-[10px] text-gray-400 font-semibold pt-1">
                        <span className="flex items-center gap-1"><Shield className="h-3 w-3 text-green-500" /> 100% Free</span>
                        <span>•</span>
                        <span>0% Brokerage</span>
                        <span>•</span>
                        <span>Instant Call</span>
                    </div>
                </form>
            </div>
        )
    }

    // MODAL OVERLAY VARIANT
    if (variant === 'modal') {
        return (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-gray-100 max-w-lg w-full relative">
                {onClose && (
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
                    >
                        <X className="h-5 w-5" />
                    </button>
                )}

                <div className="text-center space-y-2 mb-6">
                    <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        <Sparkles className="h-3.5 w-3.5" /> 100% Free Lead Assistance
                    </div>
                    <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                        Get Plot Options in <span className="text-green-600">{localityName}</span>
                    </h3>
                    <p className="text-xs text-gray-500">Enter details to receive verified VDA plot list & free expert callback</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-green-500 outline-none text-sm font-medium"
                            value={formData.fullName}
                            onChange={(e) => handleChange('fullName', e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Number (WhatsApp) *</label>
                        <input
                            type="tel"
                            placeholder="9876543210"
                            maxLength={10}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-green-500 outline-none text-sm font-medium"
                            value={formData.mobile}
                            onChange={(e) => handleChange('mobile', e.target.value.replace(/\D/g, ''))}
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1">Budget / Plot Requirement</label>
                        <select
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:border-green-500 outline-none text-xs font-bold bg-white"
                            value={formData.sizeBudget}
                            onChange={(e) => handleChange('sizeBudget', e.target.value)}
                        >
                            {SIZE_BUDGET_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>

                    {error && <p className="text-xs text-red-500 font-bold">{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-black py-3.5 px-4 rounded-xl text-sm shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
                        Connect with Varanasi Legal Expert →
                    </button>
                </form>
            </div>
        )
    }

    // FULL SECTION VARIANT (DEFAULT)
    return (
        <section id="buyer-lead-form" className="py-16 bg-gradient-to-br from-green-50 via-white to-emerald-50">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto">

                    {/* Form Header */}
                    <div className="text-center mb-10 space-y-3">
                        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold">
                            <Sparkles className="h-4 w-4" />
                            100% Free Service
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                            Get Verified VDA Approved Plots in{' '}
                            <span className="text-green-600">{localityName}</span>
                            <br />
                            <span className="text-xl md:text-2xl font-semibold text-gray-500">– Free Expert Help</span>
                        </h2>
                    </div>

                    {/* Form Card */}
                    <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl shadow-green-100/50 border border-green-100 p-8 md:p-10 space-y-6">

                        {/* 1. Full Name */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Full Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 font-medium"
                                    value={formData.fullName}
                                    onChange={(e) => handleChange('fullName', e.target.value)}
                                    id="buyer-full-name"
                                    required
                                />
                            </div>
                        </div>

                        {/* 2. Mobile Number */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Mobile Number <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-500 font-medium text-sm">
                                    <span className="text-lg">🇮🇳</span> +91
                                </div>
                                <input
                                    type="tel"
                                    placeholder="9876543210"
                                    maxLength={10}
                                    className="w-full pl-[5.5rem] pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 font-medium"
                                    value={formData.mobile}
                                    onChange={(e) => handleChange('mobile', e.target.value.replace(/\D/g, ''))}
                                    id="buyer-mobile"
                                    required
                                />
                            </div>
                        </div>

                        {/* 3. WhatsApp Number */}
                        <div>
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-sm font-bold text-gray-700">
                                    WhatsApp Number
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer select-none">
                                    <input
                                        type="checkbox"
                                        checked={sameAsMobile}
                                        onChange={(e) => handleSameAsMobile(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                                        id="buyer-same-as-mobile"
                                    />
                                    <span className="text-sm text-gray-500 font-medium">Same as Mobile</span>
                                </label>
                            </div>
                            {!sameAsMobile && (
                                <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1 text-gray-500 font-medium text-sm">
                                        <span className="text-lg">🇮🇳</span> +91
                                    </div>
                                    <input
                                        type="tel"
                                        placeholder="9876543210"
                                        maxLength={10}
                                        className="w-full pl-[5.5rem] pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 font-medium"
                                        value={formData.whatsapp}
                                        onChange={(e) => handleChange('whatsapp', e.target.value.replace(/\D/g, ''))}
                                        id="buyer-whatsapp"
                                    />
                                </div>
                            )}
                        </div>

                        {/* 4. Email (optional) */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Email <span className="text-gray-400 font-normal">(optional)</span>
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 font-medium"
                                    value={formData.email}
                                    onChange={(e) => handleChange('email', e.target.value)}
                                    id="buyer-email"
                                />
                            </div>
                        </div>

                        {/* 5. Plot Size & Budget */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Plot Size & Budget <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <select
                                    className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 font-medium appearance-none bg-white cursor-pointer"
                                    value={formData.sizeBudget}
                                    onChange={(e) => handleChange('sizeBudget', e.target.value)}
                                    id="buyer-size-budget"
                                >
                                    {SIZE_BUDGET_OPTIONS.map((opt) => (
                                        <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                            </div>
                        </div>

                        {/* 6. Specific Requirement */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                Specific Requirement
                            </label>
                            <textarea
                                placeholder="Near station, corner plot, VDA approved only, ready to move, etc."
                                rows={3}
                                className="w-full px-4 py-3.5 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-100 outline-none transition-all text-gray-900 font-medium resize-none"
                                value={formData.requirement}
                                onChange={(e) => handleChange('requirement', e.target.value)}
                                id="buyer-requirement"
                            />
                        </div>

                        {/* 7. Site Visit Checkbox */}
                        <label className="flex items-start gap-3 cursor-pointer select-none p-4 bg-green-50 border border-green-200 rounded-xl hover:bg-green-100/70 transition-colors">
                            <input
                                type="checkbox"
                                checked={formData.wantsSiteVisit}
                                onChange={(e) => handleChange('wantsSiteVisit', e.target.checked)}
                                className="w-5 h-5 mt-0.5 rounded border-green-300 text-green-600 focus:ring-green-500"
                                id="buyer-site-visit"
                            />
                            <div>
                                <span className="text-sm font-bold text-green-800">
                                    I want FREE VDA Document Verification + Site Visit Assistance
                                </span>
                                <p className="text-xs text-green-600 mt-1">Our expert will personally visit the site and verify all documents</p>
                            </div>
                        </label>

                        {/* Error */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm font-medium">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-xl shadow-green-200 hover:shadow-green-300 transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-60 cursor-pointer group"
                            id="buyer-submit-btn"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <MessageCircle className="h-6 w-6 fill-current" />
                                    Send My Requirements on WhatsApp →
                                </>
                            )}
                        </button>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                            <div className="flex items-center gap-1.5 text-sm text-gray-500">
                                <Shield className="h-4 w-4 text-green-500" />
                                <span className="font-semibold">100% Free</span>
                            </div>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500 font-semibold">No Brokerage</span>
                            <span className="text-gray-300">•</span>
                            <span className="text-sm text-gray-500 font-semibold">Legal Title Check Included</span>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}
