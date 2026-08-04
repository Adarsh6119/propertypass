'use client'

import { useState } from 'react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  FileCheck2, CheckSquare, Printer, ArrowRight, ShieldCheck,
  HelpCircle, Info, Sparkles, Building2
} from 'lucide-react'

export default function DocumentChecklistPage() {
  const [plotType, setPlotType] = useState('vda') // 'vda', 'freehold', 'agricultural'
  const [buyingStage, setBuyingStage] = useState('planning') // 'planning', 'token_paid', 'registry_soon'

  const getChecklistItems = () => {
    const baseItems = [
      { id: 'saledeed', name: 'Original Sale Deed (Bainama)', category: 'Ownership', critical: true, desc: 'Mother title deed of current owner' },
      { id: 'khatauni', name: 'Latest Khatauni (UP Bhulekh)', category: 'Revenue', critical: true, desc: 'Verification of ownership & 143 status on upbhulekh.gov.in' },
      { id: 'ec', name: 'Encumbrance Certificate (EC - Form 15/16)', category: 'Legal', critical: true, desc: '12-30 years non-encumbrance record from Registrar' },
      { id: 'tax', name: 'Nagar Nigam / Municipal Tax Receipt', category: 'Tax', critical: false, desc: 'Property tax payment receipt' },
      { id: 'aadhaar', name: 'Seller Aadhaar & PAN Card', category: 'Identity', critical: true, desc: 'Identity verification of land owner' }
    ]

    if (plotType === 'vda') {
      baseItems.push(
        { id: 'vda_layout', name: 'VDA Approved Layout Plan Copy', category: 'Approval', critical: true, desc: 'Varanasi Development Authority approved map' },
        { id: 'vda_noc', name: 'VDA Development NOC', category: 'Approval', critical: true, desc: 'NOC from VDA for layout development' }
      )
    }

    if (plotType === 'agricultural') {
      baseItems.push(
        { id: 'sec143', name: 'Section 143/80 Non-Agricultural Permission', category: 'Revenue', critical: true, desc: 'Abadi conversion order by Sub-Divisional Magistrate (SDM)' },
        { id: 'ceiling', name: 'Ceiling Limit Declaration', category: 'Revenue', critical: true, desc: 'Declaration under UP Revenue Code' }
      )
    }

    if (plotType === 'freehold') {
      baseItems.push(
        { id: 'nazul', name: 'Nazul Freehold Conversion Deed', category: 'Government', critical: true, desc: 'District Magistrate lease conversion letter' }
      )
    }

    baseItems.push(
      { id: 'possession', name: 'Physical Site Boundary Verification (Demarcation)', category: 'Field', critical: true, desc: 'Pillars/boundary check on site' },
      { id: 'link_deeds', name: 'Chain of Title (Prior 30 Years Registry Deeds)', category: 'Ownership', critical: true, desc: 'Past buyers & seller transaction trail' },
      { id: 'rera', name: 'UP RERA Registration Certificate (If Builder Colony)', category: 'RERA', critical: false, desc: 'RERA project registration number' }
    )

    return baseItems
  }

  const items = getChecklistItems()

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      {/* Hero Header */}
      <section className="pt-28 pb-12 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4 px-4 py-1 text-sm">
            📋 Varanasi Buyer Protection Tool
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Property Document Checklist Generator (Varanasi 2026)
          </h1>
          <p className="text-lg text-green-100/90 max-w-2xl mx-auto leading-relaxed">
            Generate a personalized 15-point document verification checklist tailored for your plot purchase in Varanasi.
          </p>
        </div>
      </section>

      {/* Generator Section */}
      <section className="py-12 container mx-auto px-4 max-w-5xl">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-0 shadow-xl rounded-3xl overflow-hidden bg-white">
              <CardHeader className="bg-green-50 border-b border-green-100 pb-4">
                <CardTitle className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-green-600" /> Customize Checklist
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Plot Type</label>
                  <div className="space-y-2">
                    {[
                      { id: 'vda', label: 'VDA Approved Layout Plot' },
                      { id: 'freehold', label: 'Freehold / Municipal Plot' },
                      { id: 'agricultural', label: 'Agricultural / Section 143 Plot' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setPlotType(t.id)}
                        className={`w-full text-left p-3 rounded-xl text-sm font-semibold border transition-all ${plotType === t.id
                          ? 'bg-green-600 text-white border-green-600 shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={() => window.print()}
                  variant="outline"
                  className="w-full rounded-xl h-11 border-gray-300"
                >
                  <Printer className="w-4 h-4 mr-2" /> Print Checklist PDF
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Generated Checklist output */}
          <div className="lg:col-span-8">
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white p-6 md:p-8">
              <div className="flex justify-between items-center border-b pb-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Custom Document Verification Checklist</h2>
                  <p className="text-xs text-gray-500 mt-1">Generated for: {plotType.toUpperCase()} Plot in Varanasi</p>
                </div>
                <Badge className="bg-green-100 text-green-800">
                  {items.length} Essential Checks
                </Badge>
              </div>

              <div className="space-y-4">
                {items.map((item, idx) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-start gap-4">
                    <div className="mt-1 w-6 h-6 rounded-lg bg-green-100 text-green-700 flex items-center justify-center flex-shrink-0 text-xs font-bold">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-gray-900 text-base">{item.name}</h4>
                        {item.critical && (
                          <Badge className="bg-red-100 text-red-700 text-[10px]">CRITICAL</Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-green-50 rounded-2xl border border-green-200 flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-green-900">Want PropertyPass Experts to Check These Docs For You?</h4>
                  <p className="text-xs text-green-700">First plot document verification is completely FREE.</p>
                </div>
                <a href="/plot-verification-varanasi">
                  <Button className="bg-green-600 hover:bg-green-700 text-white rounded-xl h-11 px-6 font-bold whitespace-nowrap">
                    Get Free Verification <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
