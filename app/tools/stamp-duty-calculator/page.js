'use client'

import { useState } from 'react'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Calculator, CheckCircle2, IndianRupee, ShieldAlert, FileText,
  HelpCircle, ChevronRight, Info, ArrowRight, Share2, Printer
} from 'lucide-react'

export default function StampDutyCalculatorPage() {
  const [propertyValue, setPropertyValue] = useState(5000000) // Default ₹50 Lakhs
  const [propertyType, setPropertyType] = useState('residential') // 'residential', 'commercial', 'agricultural'
  const [gender, setGender] = useState('male') // 'male', 'female', 'joint'

  // Calculations according to UP Stamp & Registration Rules 2026
  const calculateFees = () => {
    const val = Number(propertyValue) || 0
    let stampRate = 0.07 // Default 7% for male

    if (gender === 'female') {
      // UP rebate for women: 6% if value <= 10Lakh, or ₹10,000 flat discount on stamp duty
      if (val <= 1000000) {
        stampRate = 0.06
      } else {
        stampRate = 0.07
      }
    } else if (gender === 'joint') {
      stampRate = 0.065
    }

    let stampDuty = val * stampRate
    if (gender === 'female' && val > 1000000) {
      stampDuty = Math.max(0, stampDuty - 10000) // ₹10,000 female concession in UP
    }

    // Registration Fee in UP is 1% of property value (max capped at ₹20,000 for standard residential or percentage)
    const registrationFee = Math.min(20000, val * 0.01)
    const advocateLegalFee = Math.round(val * 0.005) // Estimated ~0.5%
    const totalCost = val + stampDuty + registrationFee

    return {
      propertyValue: val,
      stampDuty: Math.round(stampDuty),
      stampRate: (stampDuty / (val || 1)) * 100,
      registrationFee: Math.round(registrationFee),
      advocateLegalFee,
      totalCost: Math.round(totalCost),
      govtFeeTotal: Math.round(stampDuty + registrationFee)
    }
  }

  const result = calculateFees()

  const formatINR = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val)
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Varanasi mein stamp duty kitni lagti hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Uttar Pradesh (Varanasi) mein males ke liye stamp duty 7% hai. Females ke liye ₹10,000 ki chhoot (concession) milti hai ya 10 lakh tak ke property pe 6% stamp duty lagti hai. Joint buyers ke liye 6.5% stamp duty rate hai."
        }
      },
      {
        "@type": "Question",
        "name": "Varanasi mein registration fee kitni hoti hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "UP registration rules ke mutabiq registration fee property value ka 1% lagta hai (maximum cap ₹20,000 hota hai)."
        }
      },
      {
        "@type": "Question",
        "name": "Plot kharidne se pehle Stamp Duty kis value pe calculate hoti hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Stamp duty Circle Rate (Government minimum rate) ya actual Agreement Sale Value - dono mein se jo BADA (higher) hoga uspar calculate hoti hai."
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
            🧮 UP Real Estate Legal Calculator
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Stamp Duty & Registration Charges Calculator Varanasi (2026)
          </h1>
          <p className="text-lg text-green-100/90 max-w-2xl mx-auto leading-relaxed">
            Calculate accurate UP Government Stamp Duty, Registration Fee & Sub-Registrar charges for buying plot/property in Varanasi.
          </p>
        </div>
      </section>

      {/* Main Calculator Body */}
      <section className="py-12 container mx-auto px-4 max-w-5xl">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Inputs Section */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="border-0 shadow-xl rounded-3xl overflow-hidden bg-white">
              <CardHeader className="bg-green-50 border-b border-green-100 pb-4">
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-green-600" /> Property Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Property Value */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Property Market Value or Circle Rate (₹)
                  </label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      type="number"
                      value={propertyValue}
                      onChange={(e) => setPropertyValue(e.target.value)}
                      className="pl-10 h-12 text-lg font-bold text-gray-900 rounded-xl"
                      placeholder="e.g. 5000000"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-green-600" /> Stamp duty applies on whichever is higher: Circle Rate or Deal Value.
                  </p>
                </div>

                {/* Buyer Gender / Type */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Buyer Type (UP Govt Concession)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'male', label: 'Male (7%)' },
                      { id: 'female', label: 'Female (6-7%)' },
                      { id: 'joint', label: 'Joint (6.5%)' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setGender(opt.id)}
                        className={`py-3 px-2 rounded-xl text-sm font-semibold border transition-all ${gender === opt.id
                          ? 'bg-green-600 text-white border-green-600 shadow-md'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property Category */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Property Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'residential', label: 'Residential Plot' },
                      { id: 'commercial', label: 'Commercial' },
                      { id: 'agricultural', label: 'Agricultural' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setPropertyType(t.id)}
                        className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition-all ${propertyType === t.id
                          ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm'
                          : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                          }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Warning Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3.5">
              <ShieldAlert className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900 leading-relaxed">
                <strong className="block font-bold mb-1">Warning Before Registering Plot in Varanasi:</strong>
                Never pay stamp duty before verifying VDA masterplan alignment and title clearance. Fraudulent plots cannot be registered safely.
              </div>
            </div>
          </div>

          {/* Result Output Card */}
          <div className="lg:col-span-6">
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white sticky top-28">
              <CardHeader className="bg-gradient-to-r from-green-700 to-emerald-700 text-white p-6">
                <p className="text-xs uppercase tracking-wider font-semibold text-green-200 mb-1">
                  Calculation Summary (UP IGRS Norms)
                </p>
                <CardTitle className="text-3xl font-extrabold">
                  {formatINR(result.govtFeeTotal)}
                </CardTitle>
                <p className="text-sm text-green-100 mt-1">
                  Total Govt Charges (Stamp Duty + Registration)
                </p>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-3 border-b border-gray-100 pb-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium">Property Consideration Value</span>
                    <span className="font-bold text-gray-900">{formatINR(result.propertyValue)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      Stamp Duty ({result.stampRate.toFixed(1)}%)
                    </span>
                    <span className="font-bold text-green-700">{formatINR(result.stampDuty)}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600 font-medium flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      Registration Fee (1% max ₹20k)
                    </span>
                    <span className="font-bold text-blue-700">{formatINR(result.registrationFee)}</span>
                  </div>
                </div>

                {/* Total Cost Outflow */}
                <div className="bg-green-50 p-4 rounded-2xl flex justify-between items-center">
                  <div>
                    <span className="text-xs text-green-700 font-bold uppercase block">Total Net Investment Outflow</span>
                    <span className="text-xs text-gray-500">(Property Value + Stamp Duty + Registration)</span>
                  </div>
                  <span className="text-xl font-extrabold text-green-800">{formatINR(result.totalCost)}</span>
                </div>

                <div className="pt-2 flex gap-3">
                  <Button
                    onClick={() => window.print()}
                    variant="outline"
                    className="flex-1 rounded-xl h-11 border-gray-300"
                  >
                    <Printer className="w-4 h-4 mr-2" /> Print Summary
                  </Button>
                  <a
                    href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ki%20FREE%20verification%20karwani%20hai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl h-11">
                      Verify Plot Free →
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Informational Guide & FAQs */}
        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Stamp Duty Rates in Varanasi (Uttar Pradesh) 2026
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              When purchasing land or plots in Varanasi (Sarnath, Rohania, Shivpur, Babatpur, Lanka, etc.), buyers must pay Stamp Duty to the UP Stamp & Registration Department (IGRS UP).
            </p>
            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 bg-gray-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">Male Buyers</h4>
                <p className="text-2xl font-extrabold text-green-600 mb-1">7%</p>
                <p className="text-xs text-gray-500">Standard stamp duty rate across UP urban areas.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">Female Buyers</h4>
                <p className="text-2xl font-extrabold text-green-600 mb-1">6% / Concession</p>
                <p className="text-xs text-gray-500">6% rate for property ≤ ₹10L or ₹10,000 flat discount.</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">Joint (Male + Female)</h4>
                <p className="text-2xl font-extrabold text-green-600 mb-1">6.5%</p>
                <p className="text-xs text-gray-500">Special concessional joint registration rate.</p>
              </div>
            </div>
          </div>

          {/* FAQs Section */}
          <div className="border-t pt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-green-600" /> Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              {faqSchema.mainEntity.map((faq, i) => (
                <div key={i} className="p-5 bg-gray-50 rounded-2xl">
                  <h4 className="font-bold text-gray-900 mb-2">{faq.name}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{faq.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
