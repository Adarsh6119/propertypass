'use client'

import { useState } from 'react'
import { CheckCircle2, Phone, Mail, User, ChevronDown, MessageCircle, Shield, Loader2, Sparkles } from 'lucide-react'

const WHATSAPP_NUMBER = '919876543210' // Replace with actual PropertyPass WhatsApp number

const SIZE_BUDGET_OPTIONS = [
    '800-1500 sq.ft | Under ₹50 Lakh',
    '1500-3000 sq.ft | ₹50 Lakh – ₹1 Cr',
    '3000-5000 sq.ft | ₹1 Cr – ₹2 Cr',
    'Above 5000 sq.ft | Above ₹2 Cr',
    'Any size – Investment purpose',
]

export default function BuyerLeadForm({ localityName }) {
    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        whatsapp: '',
        email: '',
        sizeBudget: '',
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
        if (!formData.sizeBudget) { setError('Please select your plot size & budget'); return }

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
            const waNumber = WHATSAPP_NUMBER
            const message = encodeURIComponent(
                `Hi PropertyPass, I filled the form for ${localityName} plots. My requirement: ${formData.sizeBudget}. Name: ${formData.fullName}`
            )
            setTimeout(() => {
                window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank')
            }, 1500)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    if (submitted) {
        return (
            <section id="buyer-lead-form" className="py-16 bg-gradient-to-br from-green-50 via-white to-emerald-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-xl mx-auto text-center space-y-6 py-12">
                        {/* Success Animation */}
                        <div className="relative inline-block">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
                                <CheckCircle2 className="h-14 w-14 text-green-600" />
                            </div>
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full animate-ping" />
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                            Thank you {formData.fullName}! 🎉
                        </h3>
                        <p className="text-lg text-gray-600">
                            Our Varanasi expert will call you in next <span className="font-bold text-green-600">10-15 minutes</span> on WhatsApp.
                        </p>

                        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 inline-block">
                            <div className="flex items-center justify-center gap-2 text-green-700 font-semibold">
                                <MessageCircle className="h-5 w-5" />
                                Opening WhatsApp...
                            </div>
                        </div>

                        {/* Trust badges */}
                        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 text-sm text-gray-500">
                            <span className="flex items-center gap-1"><Shield className="h-4 w-4 text-green-500" /> 100% Free</span>
                            <span className="text-gray-300">|</span>
                            <span>No Brokerage</span>
                            <span className="text-gray-300">|</span>
                            <span>1300+ investors verified this month</span>
                        </div>
                    </div>
                </div>
            </section>
        )
    }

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
                                    <option value="">Select your requirement</option>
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
                            className="w-full bg-green-600 hover:bg-green-700 active:bg-green-800 text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-xl shadow-green-200 hover:shadow-green-300 transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed group"
                            id="buyer-submit-btn"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-6 w-6 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                <>
                                    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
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
                            <span className="text-sm text-gray-500 font-semibold">1300+ investors verified this month</span>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}
