'use client'

import { useState } from 'react'
import { CheckCircle2, Phone, Mail, User, ChevronDown, MessageCircle, Shield, Loader2, Sparkles, MapPin, Building, Globe } from 'lucide-react'

const WHATSAPP_NUMBER = '918400565666'

const BUDGET_OPTIONS = [
    '₹1–5 Cr | Medium Scale Land',
    '₹5–10 Cr | Large Parcel',
    '₹10–25 Cr | Prime Highway / Development',
    '₹25 Cr+ | Mega Commercial / Institutional'
]

const LAND_REQUIREMENT_OPTIONS = [
    '2 Bigha (~54,000 sq.ft)',
    '5 Bigha (~1,35,000 sq.ft)',
    '10 Bigha (~2,70,000 sq.ft)',
    '20+ Bigha (Large Land Bank)'
]

const PURPOSE_OPTIONS = [
    'Investment (Capital Appreciation)',
    'Development (Plotted / Group Housing)',
    'Farmhouse / Resort / Hospitality',
    'Commercial / Warehouse / Industrial'
]

export default function OutstationInvestorForm({ variant = 'full', id = 'investor-lead-form' }) {
    const [formData, setFormData] = useState({
        fullName: '',
        mobile: '',
        city: '',
        budget: BUDGET_OPTIONS[0],
        landRequirement: LAND_REQUIREMENT_OPTIONS[0],
        purpose: PURPOSE_OPTIONS[0],
        notes: ''
    })
    const [loading, setLoading] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (!formData.fullName.trim()) { setError('Please enter your name'); return }
        if (!formData.mobile.trim() || formData.mobile.length < 10) { setError('Please enter a valid 10-digit mobile number'); return }

        setLoading(true)

        try {
            const res = await fetch('/api/buyer-leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: formData.fullName,
                    mobile: formData.mobile,
                    whatsapp: formData.mobile,
                    sizeBudget: `${formData.landRequirement} | ${formData.budget}`,
                    requirement: `[Outstation Land Investor from ${formData.city || 'Outstation'}] Purpose: ${formData.purpose}. Notes: ${formData.notes}`,
                    locality: 'Varanasi Large Land / Outstation',
                    isOutstationInvestor: true,
                    investorDetails: formData
                }),
            })

            const data = await res.json()
            if (!res.ok) throw new Error(data.error || 'Something went wrong')

            setSubmitted(true)

            // Open WhatsApp with tailored message
            const message = encodeURIComponent(
                `Hi PropertyPass, I am an outstation investor (${formData.city || 'Mumbai/Outstation'}). Looking for ${formData.landRequirement} in Varanasi for ${formData.purpose}. Budget: ${formData.budget}. Name: ${formData.fullName}`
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

    if (submitted) {
        return (
            <div className="text-center space-y-4 py-10 px-6 bg-white rounded-3xl border-2 border-green-300 shadow-2xl">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-black text-gray-900">
                    Request Received, {formData.fullName}! 🎉
                </h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto">
                    Our Senior Land Acquisition & Due Diligence team will connect with you directly. We will prepare a personalized shortlist of verified <strong>{formData.landRequirement}</strong> land parcels matching your <strong>{formData.purpose}</strong> requirement.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-xs font-bold text-green-700 flex items-center justify-center gap-2">
                    <MessageCircle className="h-4 w-4" /> Redirecting to WhatsApp for Priority Support...
                </div>
            </div>
        )
    }

    return (
        <div id={id} className="bg-white rounded-3xl shadow-2xl border-2 border-green-500/20 p-6 sm:p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-green-700 to-emerald-800 text-white text-[11px] uppercase font-black px-5 py-2 rounded-bl-2xl tracking-widest flex items-center gap-1.5 shadow-md">
                <Globe className="h-3.5 w-3.5 text-green-300" /> Outstation Investor Service
            </div>

            {/* Header */}
            <div className="space-y-2 mb-8 pr-12">
                <div className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="h-3.5 w-3.5" /> Direct Land Shortlist
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight leading-tight">
                    Looking for 2–20 Bigha Land in Varanasi?
                </h3>
                <p className="text-sm text-gray-600 font-medium">
                    Tell us your budget, preferred location and intended use. We&apos;ll shortlist matching properties with complete title verification reports.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Budget Selection */}
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Budget Range <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3.5 text-sm font-bold text-gray-900 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-green-600 focus:bg-white outline-none appearance-none cursor-pointer"
                                value={formData.budget}
                                onChange={(e) => handleChange('budget', e.target.value)}
                            >
                                {BUDGET_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Land Requirement */}
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Land Requirement <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3.5 text-sm font-bold text-gray-900 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-green-600 focus:bg-white outline-none appearance-none cursor-pointer"
                                value={formData.landRequirement}
                                onChange={(e) => handleChange('landRequirement', e.target.value)}
                            >
                                {LAND_REQUIREMENT_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Purpose */}
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Intended Purpose <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <select
                                className="w-full px-4 py-3.5 text-sm font-bold text-gray-900 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-green-600 focus:bg-white outline-none appearance-none cursor-pointer"
                                value={formData.purpose}
                                onChange={(e) => handleChange('purpose', e.target.value)}
                            >
                                {PURPOSE_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>{opt}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Investor City (e.g. Mumbai, Delhi, Dubai) */}
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Your Current Location / City
                        </label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="e.g. City outside Varanasi / State / NRI"
                                className="w-full pl-11 pr-4 py-3 text-sm font-medium border-2 border-slate-200 rounded-2xl focus:border-green-600 outline-none"
                                value={formData.city}
                                onChange={(e) => handleChange('city', e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Your Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Enter full name"
                                className="w-full pl-11 pr-4 py-3 text-sm font-medium border-2 border-slate-200 rounded-2xl focus:border-green-600 outline-none"
                                value={formData.fullName}
                                onChange={(e) => handleChange('fullName', e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                            Mobile / WhatsApp Number <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-500">🇮🇳 +91</span>
                            <input
                                type="tel"
                                placeholder="9876543210"
                                maxLength={10}
                                className="w-full pl-16 pr-4 py-3 text-sm font-medium border-2 border-slate-200 rounded-2xl focus:border-green-600 outline-none"
                                value={formData.mobile}
                                onChange={(e) => handleChange('mobile', e.target.value.replace(/\D/g, ''))}
                                required
                            />
                        </div>
                    </div>
                </div>

                {/* Specific Notes */}
                <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                        Preferred Belt / Special Instructions (Optional)
                    </label>
                    <textarea
                        placeholder="e.g. Prefer Ring Road phase 2, Babatpur airport corridor, near NH-19, or clear VDA masterplan alignment."
                        rows={2}
                        className="w-full px-4 py-3 text-sm border-2 border-slate-200 rounded-2xl focus:border-green-600 outline-none resize-none font-medium text-gray-800"
                        value={formData.notes}
                        onChange={(e) => handleChange('notes', e.target.value)}
                    />
                </div>

                {error && <p className="text-xs text-red-600 font-bold bg-red-50 p-3 rounded-xl border border-red-200">{error}</p>}

                {/* Submit button */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white font-extrabold py-4 px-6 rounded-2xl text-base shadow-xl shadow-green-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <Loader2 className="h-5 w-5 animate-spin" /> Processing Shortlist...
                        </>
                    ) : (
                        <>
                            <MessageCircle className="h-5 w-5 fill-current" /> Request Outstation Land Shortlist & Verification Report →
                        </>
                    )}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500 font-semibold pt-1 border-t border-gray-100">
                    <span className="flex items-center gap-1.5 text-slate-700"><Shield className="h-4 w-4 text-green-600" /> 100% Confidential</span>
                    <span>•</span>
                    <span className="text-slate-700">30-Yr Lawyer Legal Search</span>
                    <span>•</span>
                    <span className="text-slate-700">Drone & Site Representation</span>
                </div>
            </form>
        </div>
    )
}
