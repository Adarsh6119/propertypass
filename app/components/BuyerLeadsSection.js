'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  MapPin, IndianRupee, MessageCircle, CheckCircle2, Flame,
  Clock, Sparkles, Filter, PlusCircle, ArrowRight, UserCheck
} from 'lucide-react'

const WHATSAPP_NUMBER = '918400565666'

export const verifiedBuyerLeads = [
  {
    id: 'bl-101',
    fullName: 'Vikramaditya Pandey',
    role: 'Govt Official (Railways)',
    locality: 'Shivpur',
    localityDetail: 'Near Ring Road Phase 1',
    sizeBudget: '1500 sq ft • ₹45-50 Lakh',
    requirement: 'Immediate requirement for residential plot near Ring Road Phase 1. Registry within 15 days. Clean title required.',
    priority: 'hot',
    tag: '🔥 Immediate Buyer',
    timeAgo: '2 hours ago',
    verified: true,
  },
  {
    id: 'bl-102',
    fullName: 'Dr. Anand Srivastava',
    role: 'Senior Doctor (BHU)',
    locality: 'Pindra',
    localityDetail: 'Airport Highway corridor',
    sizeBudget: '2000 sq ft • ₹60-70 Lakh',
    requirement: 'Looking for verified plot near Airport highway. Need minimum 30 ft wide road and strict VDA approval.',
    priority: 'important',
    tag: '⭐ VDA Approved Only',
    timeAgo: '4 hours ago',
    verified: true,
  },
  {
    id: 'bl-103',
    fullName: 'Amitabh Jaiswal',
    role: 'Business Owner',
    locality: 'Rohania',
    localityDetail: 'NH-19 Bypass side',
    sizeBudget: '2500 sq ft • ₹65-75 Lakh',
    requirement: 'Wants 2500 sq ft corner plot in gated society near NH-19. Loan facility from nationalized bank preferred.',
    priority: 'hot',
    tag: '🎯 Corner Plot / Gated Society',
    timeAgo: 'Yesterday',
    verified: true,
  },
  {
    id: 'bl-104',
    fullName: 'Sunil Kumar Gupta',
    role: 'Corporate Professional',
    locality: 'Babatpur',
    localityDetail: 'Ring Road Phase 2 connector',
    sizeBudget: '1000-1200 sq ft • ₹25-30 Lakh',
    requirement: 'Exploring investment options for small residential plot near Airport. Ready for spot token if papers are clear.',
    priority: 'warm',
    tag: '💼 Budget Investment',
    timeAgo: '1 day ago',
    verified: true,
  },
  {
    id: 'bl-105',
    fullName: 'Pradeep Verma',
    role: 'Local Trader / Investor',
    locality: 'Ramnagar',
    localityDetail: 'Parao - Ramnagar Main Road',
    sizeBudget: '2000 sq ft • ₹40-50 Lakh',
    requirement: 'Commercial or semi-commercial plot near main road for warehouse / showroom setup with wide frontage.',
    priority: 'important',
    tag: '🏢 Commercial / Main Road',
    timeAgo: '2 days ago',
    verified: true,
  },
  {
    id: 'bl-106',
    fullName: 'Rajesh K. Mishra',
    role: 'Civil Engineer',
    locality: 'Sarnath',
    localityDetail: 'Near Ring Road Cut',
    sizeBudget: '1200 sq ft • ₹35-40 Lakh',
    requirement: 'Urgent requirement for peaceful residential locality near Sarnath Ring Road cut. Ready for token amount this week.',
    priority: 'hot',
    tag: '⚡ Ready for Token',
    timeAgo: '3 days ago',
    verified: true,
  }
]

const LOCALITY_TABS = ['All Varanasi', 'Shivpur', 'Pindra', 'Rohania', 'Babatpur', 'Ramnagar', 'Sarnath']

export default function BuyerLeadsSection() {
  const [activeTab, setActiveTab] = useState('All Varanasi')

  const filteredLeads = activeTab === 'All Varanasi'
    ? verifiedBuyerLeads
    : verifiedBuyerLeads.filter(l => l.locality.toLowerCase().includes(activeTab.toLowerCase()))

  const getWhatsAppLink = (lead) => {
    const message = `Hi PropertyPass, I have a matching plot for verified buyer "${lead.fullName}" in ${lead.locality} (${lead.sizeBudget}). Please connect me with the buyer.`
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
  }

  const scrollToLeadForm = () => {
    const el = document.getElementById('buyer-lead-form')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="buyer-leads" className="py-20 bg-slate-900 text-white border-t border-b border-slate-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mb-3 px-3 py-1 font-semibold text-xs uppercase tracking-wider">
            🔥 Live Buyer Demand in Varanasi
          </Badge>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            Verified Buyer Leads & Requirements
          </h2>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            These genuine buyers are actively looking for verified plots in Varanasi with ready budgets.
            Sellers & Agents: Click WhatsApp to connect and send matching plot details directly!
          </p>
        </div>

        {/* Locality Filter Pills */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {LOCALITY_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-semibold transition-all ${
                activeTab === tab
                  ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/25 scale-105'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Buyer Leads Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
          {filteredLeads.map((lead) => (
            <Card
              key={lead.id}
              className="bg-slate-800/90 border-slate-700 hover:border-emerald-500/60 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 rounded-2xl flex flex-col justify-between overflow-hidden"
            >
              <CardContent className="p-6 flex flex-col justify-between h-full space-y-4">
                {/* Header: Name + Status */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-slate-950 font-black text-sm shadow-md">
                        {lead.fullName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-white text-base leading-tight">
                            {lead.fullName}
                          </h3>
                          <CheckCircle2 className="h-4 w-4 text-emerald-400 fill-emerald-400/20" />
                        </div>
                        <p className="text-xs text-slate-400 font-medium">
                          {lead.role}
                        </p>
                      </div>
                    </div>

                    <Badge className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] px-2 py-0.5 whitespace-nowrap">
                      {lead.tag}
                    </Badge>
                  </div>

                  {/* Metadata Chips */}
                  <div className="flex flex-wrap gap-2 pt-2 pb-1">
                    <div className="flex items-center gap-1 text-xs text-slate-300 bg-slate-900/70 border border-slate-700/80 px-2.5 py-1 rounded-lg">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                      <span className="font-semibold text-emerald-300">{lead.locality}</span>
                      <span className="text-slate-400 text-[11px]">({lead.localityDetail})</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-300 bg-slate-900/70 border border-slate-700/80 px-2.5 py-1 rounded-lg">
                      <IndianRupee className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span className="font-bold text-amber-300">{lead.sizeBudget}</span>
                    </div>
                  </div>

                  {/* Requirement Text */}
                  <div className="mt-3 bg-slate-900/50 border border-slate-800 rounded-xl p-3">
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                      "{lead.requirement}"
                    </p>
                  </div>
                </div>

                {/* Footer: Posted time + WhatsApp CTA */}
                <div className="pt-3 border-t border-slate-700/70 space-y-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-500" /> Verified {lead.timeAgo}
                    </span>
                    <span className="text-emerald-400 font-medium flex items-center gap-1">
                      <UserCheck className="h-3 w-3" /> Ready Buyer
                    </span>
                  </div>

                  <a
                    href={getWhatsAppLink(lead)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-slate-950 font-bold py-2.5 px-4 rounded-xl text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <MessageCircle className="h-4 w-4 fill-slate-950 text-emerald-400" />
                    Share Matching Plot on WhatsApp
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-emerald-950/60 via-slate-800 to-teal-950/60 border border-emerald-500/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-xl md:text-2xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="h-5 w-5 text-emerald-400" />
              Looking to Buy or Sell Land in Varanasi?
            </h4>
            <p className="text-xs md:text-sm text-slate-300">
              Submit your requirement to get verified buyer matches, or contact our property desk directly.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Button
              onClick={scrollToLeadForm}
              className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-5 h-11 rounded-xl text-sm shadow-md"
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Post Your Requirement (Free)
            </Button>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi PropertyPass, I want to sell/buy verified land in Varanasi.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white border border-slate-600 font-semibold px-4 h-11 rounded-xl text-sm transition-all"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
