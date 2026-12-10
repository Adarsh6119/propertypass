'use client'

import { useState } from 'react'
import { MessageCircle, Phone, CheckCircle2, Loader2, Calendar } from 'lucide-react'
import { trackAndOpenWhatsApp } from '@/app/components/WhatsAppTracker'

const PLATFORM_PHONE = '8400565666'
const PLATFORM_WA = '918400565666'

export default function PropertyEnquiryActions({ property, formattedPrice }) {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const propCode = `PP-${property.id?.substring(0, 8).toUpperCase()}`

  const handleWhatsAppClick = () => {
    const message = `Hi PropertyPass, I'm interested in: ${property.title} (${formattedPrice}) in ${property.location || 'Varanasi'}. Property ID: ${propCode}. Please share more details and arrange a site visit.`
    trackAndOpenWhatsApp({
      sourcePage: `Property Detail (${property.locality || 'Varanasi'})`,
      message,
      locality: property.locality || property.location || 'Varanasi',
      waNumber: PLATFORM_WA,
      metadata: {
        propertyId: property.id,
        title: property.title,
        price: property.price,
      },
    })
  }

  const handleCallbackSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const cleanMobile = mobile.replace(/\D/g, '')
    if (!name.trim()) {
      setError('Please enter your name')
      return
    }
    if (cleanMobile.length < 10) {
      setError('Please enter a valid 10-digit mobile number')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/buyer-leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name.trim(),
          mobile: cleanMobile.slice(-10),
          whatsapp: cleanMobile.slice(-10),
          sizeBudget: `${property.size ? `${property.size} • ` : ''}${formattedPrice}`,
          requirement: `Interested in property: ${property.title} (${propCode}) at ${property.location || 'Varanasi'}`,
          wantsSiteVisit: true,
          locality: property.locality || property.location || 'Varanasi',
          property_id: property.id,
          property_title: property.title,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to submit enquiry')
      setSubmitted(true)
      setName('')
      setMobile('')
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-4">
      {/* Primary CTA — Tracked WhatsApp to 8400565666 */}
      <button
        type="button"
        onClick={handleWhatsAppClick}
        className="w-full bg-green-600 hover:bg-green-700 h-14 text-base font-black rounded-2xl gap-3 shadow-lg shadow-green-500/20 flex items-center justify-center text-white transition-colors cursor-pointer"
      >
        <MessageCircle className="h-5 w-5" /> WhatsApp Enquiry
      </button>

      {/* Secondary CTA — Always 8400565666 */}
      <a
        href={`tel:+91${PLATFORM_PHONE}`}
        className="w-full border border-gray-200 hover:bg-gray-50 h-12 text-sm font-bold rounded-2xl gap-2 flex items-center justify-center text-gray-700 transition-colors"
      >
        <Phone className="h-4 w-4 text-green-600" /> Call Now — +91 {PLATFORM_PHONE}
      </a>

      {/* Quick Site Visit / Callback Form */}
      <div className="pt-4 border-t border-gray-100">
        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center space-y-1.5">
            <CheckCircle2 className="h-7 w-7 text-green-600 mx-auto" />
            <p className="text-sm font-bold text-green-900">Enquiry Submitted!</p>
            <p className="text-xs text-green-700">
              Our PropertyPass team (+91 {PLATFORM_PHONE}) will call you shortly with site visit details.
            </p>
          </div>
        ) : (
          <form onSubmit={handleCallbackSubmit} className="space-y-2.5">
            <p className="text-xs font-black text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-green-600" /> Request Site Visit / Callback
            </p>
            <input
              type="text"
              placeholder="Your Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-50"
              required
            />
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-50 focus-within:ring-2 focus-within:ring-green-500">
              <span className="px-3 text-xs font-bold text-gray-500 bg-gray-100 py-2.5 border-r border-gray-200">+91</span>
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
                className="flex-1 px-3 py-2.5 text-sm focus:outline-none bg-transparent"
                required
              />
            </div>
            {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Submitting...</> : 'Get Callback for This Property'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
