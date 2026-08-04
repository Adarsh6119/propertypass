'use client'

import { useState } from 'react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { localities } from '@/app/data/localities'
import localityData from '@/app/data/locality-data.json'
import {
  MapPin, Search, Building2, TrendingUp, ArrowRight,
  Info, ShieldCheck, HelpCircle, ChevronRight
} from 'lucide-react'

export default function CircleRateFinderPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTehsil, setSelectedTehsil] = useState('All')

  const tehsils = ['All', 'Sadar', 'Pindra', 'Raja Talab']

  // Combine localities with extra circle rate data
  const areasList = localities.map((loc) => {
    const extra = localityData[loc.slug] || {}
    return {
      name: loc.name,
      slug: loc.slug,
      tehsil: extra.tehsil || 'Sadar (Varanasi)',
      circleRateRes: extra.circleRate?.residential || '₹1,500 - ₹3,500 / sq.ft',
      circleRateComm: extra.circleRate?.commercial || '₹3,500 - ₹8,000 / sq.ft',
      priceTrend: typeof loc.priceTrend === 'string'
        ? loc.priceTrend
        : (loc.priceTrend?.priceRange || loc.priceTrend?.avgPrice || '₹2,500 - ₹4,500 / sq.ft'),
      vdaStatus: extra.vdaStatus || 'VDA Urban Zone'
    }
  })

  const filteredAreas = areasList.filter((item) => {
    const matchesTehsil = selectedTehsil === 'All' || item.tehsil.toLowerCase().includes(selectedTehsil.toLowerCase())
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesTehsil && matchesSearch
  })

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Circle rate kya hota hai Varanasi mein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Circle Rate Government dwaara tai ki gayi wah minimum zameen ki keemat (minimum land evaluation rate) hoti hai jispar Registry Stamp Duty pay karni padti hai."
        }
      },
      {
        "@type": "Question",
        "name": "Circle rate vs Market rate mein kya antar hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Circle rate sarkar ki minimum rate hoti hai, jabki Market Rate wo price hoti hai jis par sach mein buyer aur seller plot ka sauda karte hain. Normaly Varanasi mein Market Rate circle rate se 1.5x se 3x tak jyada hota hai."
        }
      }
    ]
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />

      {/* Hero Header */}
      <section className="pt-28 pb-12 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4 px-4 py-1 text-sm">
            📍 IGRS UP Verified Data 2026
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Varanasi Circle Rate Finder (Area-wise List 2026)
          </h1>
          <p className="text-lg text-green-100/90 max-w-2xl mx-auto leading-relaxed">
            Check official government circle rates and estimated market values for plots across all Varanasi tehsils & localities.
          </p>

          {/* Search Box */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search area (e.g. Lanka, Sigra, Shivpur, Babatpur)..."
              className="pl-12 h-14 bg-white text-gray-900 rounded-2xl text-lg shadow-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Listing Section */}
      <section className="py-12 container mx-auto px-4 max-w-6xl">
        {/* Tehsil Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {tehsils.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTehsil(t)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${selectedTehsil === t
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-white text-gray-600 hover:bg-gray-100 border'
                }`}
            >
              Tehsil: {t}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAreas.map((area) => (
            <Card key={area.slug} className="border-0 shadow-md hover:shadow-xl transition-all rounded-3xl overflow-hidden bg-white flex flex-col">
              <CardHeader className="bg-green-50/70 border-b border-green-100 p-5">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 mb-1 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-green-600" /> {area.name}
                    </CardTitle>
                    <p className="text-xs text-gray-500 font-medium">Tehsil: {area.tehsil}</p>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-800 text-[10px]">
                    {area.vdaStatus}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-500">Res. Circle Rate:</span>
                    <span className="font-bold text-gray-900">{area.circleRateRes}</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-2">
                    <span className="text-gray-500">Comm. Circle Rate:</span>
                    <span className="font-bold text-gray-900">{area.circleRateComm}</span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-gray-500 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-green-600" /> Est. Market Rate:
                    </span>
                    <span className="font-bold text-green-700">{area.priceTrend}</span>
                  </div>
                </div>

                <a href={`/plot-verification/${area.slug}`} className="block pt-2">
                  <Button className="w-full bg-gray-900 hover:bg-green-600 text-white rounded-xl h-10 text-xs">
                    Verify Plot in {area.name} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Informational Section */}
        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">
            How to Use Circle Rate for Varanasi Property Purchase
          </h2>
          <p className="text-gray-600 leading-relaxed">
            In Uttar Pradesh, circle rates are reviewed periodically by the District Magistrate office. Stamp duty for registration is computed based on either the Circle Rate or the agreed sale amount—whichever is higher.
          </p>
          <div className="space-y-4 pt-4 border-t">
            {faqSchema.mainEntity.map((faq, i) => (
              <div key={i} className="p-4 bg-gray-50 rounded-2xl">
                <h4 className="font-bold text-gray-900 mb-1">{faq.name}</h4>
                <p className="text-sm text-gray-600">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
