'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Calculator, IndianRupee, ArrowRight, ShieldAlert, HelpCircle,
  Info, Printer, CheckCircle2, MapPin, Building2, Wheat
} from 'lucide-react'

export default function RegistryCostCalculatorPage() {
  const [plotValue, setPlotValue] = useState(2500000)
  const [area, setArea] = useState('Sigra')
  const [gender, setGender] = useState('male')
  const [locationType, setLocationType] = useState('urban')

  const areas = [
    'Sigra', 'Lanka', 'Shivpur', 'Babatpur', 'Rohania', 'Sarnath',
    'Cholapur', 'Pindra', 'Ramnagar', 'Pandeypur', 'Manduadih', 'Paharia',
    'Sunderpur', 'Mahmoorganj', 'DLW Colony', 'Kabir Nagar', 'Chitaipur',
    'Lohta', 'Rajatalab', 'Dafi', 'Susuwahi', 'Godaulia'
  ]

  const calculate = () => {
    const val = Number(plotValue) || 0
    let stampDutyRate = 0.07
    let concession = 0

    if (gender === 'female') {
      stampDutyRate = val <= 1000000 ? 0.06 : 0.07
      if (val > 1000000) concession = 10000
    } else if (gender === 'joint') {
      stampDutyRate = 0.065
    }

    const stampDuty = Math.round(val * stampDutyRate - concession)
    const registrationFee = Math.round(Math.min(val * 0.01, 20000))
    const notaryFee = 500
    const writingCharge = Math.round(val * 0.001)
    const miscCharges = 1500
    const totalGovt = stampDuty + registrationFee
    const totalAll = totalGovt + notaryFee + writingCharge + miscCharges
    const grandTotal = val + totalAll

    return { stampDuty, stampDutyRate: (stampDutyRate * 100), concession, registrationFee, notaryFee, writingCharge, miscCharges, totalGovt, totalAll, grandTotal }
  }

  const result = calculate()

  const fmt = (v) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(v)

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "Varanasi mein registry karwane mein kitna kharcha aata hai?", "acceptedAnswer": { "@type": "Answer", "text": "Registry cost = Stamp Duty (7% Male / 6-7% Female / 6.5% Joint) + Registration Fee (1% max ₹20,000) + Notary & Misc charges. Total kharcha property value ka 7-8.5% hota hai approximately." }},
      { "@type": "Question", "name": "Female buyer ko stamp duty mein kitni chhoot milti hai UP mein?", "acceptedAnswer": { "@type": "Answer", "text": "UP mein ₹10 Lakh tak ki property pe female buyer ko 6% stamp duty lagti hai (1% concession). ₹10 Lakh se upar ki property pe ₹10,000 flat discount milta hai stamp duty par." }},
      { "@type": "Question", "name": "Circle rate se neeche registry ho sakti hai Varanasi mein?", "acceptedAnswer": { "@type": "Answer", "text": "Nahi. UP Stamp Act ke under stamp duty hamesha Circle Rate ya Agreement Value (jo bhi zyada ho) par calculate hoti hai. Circle rate se kam par registry karna illegal hai." }},
      { "@type": "Question", "name": "Registry ke liye kaun se documents chahiye Varanasi mein?", "acceptedAnswer": { "@type": "Answer", "text": "Registry ke liye zaruri documents: 1) Original Sale Deed, 2) Seller & Buyer Aadhaar + PAN, 3) Property Tax Receipt, 4) Encumbrance Certificate, 5) Khatauni (UP Bhulekh), 6) 2 Passport Photos, 7) 2 Gawah (Witnesses) ke Aadhaar." }}
    ]
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />

      <section className="pt-28 pb-12 bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4 px-4 py-1 text-sm">
            UP IGRS Registry Cost Calculator (2026)
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Varanasi Registry Cost Calculator — Stamp Duty, Registration Fee & Total Charges (2026)
          </h1>
          <p className="text-lg text-green-100/90 max-w-2xl mx-auto leading-relaxed">
            Calculate complete plot/property registry cost in Varanasi including UP Stamp Duty, Sub-Registrar Registration Fee, Notary & Writing charges.
          </p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 max-w-5xl">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="border-0 shadow-xl rounded-3xl overflow-hidden bg-white">
              <CardHeader className="bg-green-50 border-b border-green-100 pb-4">
                <CardTitle className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-green-600" /> Enter Property Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Plot/Property Value (₹)</label>
                  <div className="relative">
                    <IndianRupee className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input type="number" value={plotValue} onChange={(e) => setPlotValue(e.target.value)} className="pl-10 h-12 text-lg font-bold text-gray-900 rounded-xl" placeholder="e.g. 2500000" />
                  </div>
                  <p className="text-xs text-gray-500 mt-1 flex items-center gap-1"><Info className="w-3 h-3 text-green-600" /> Stamp duty is calculated on Circle Rate or Deal Value (whichever is higher)</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Area / Locality</label>
                  <select value={area} onChange={(e) => setArea(e.target.value)} className="w-full h-12 px-4 rounded-xl border border-gray-200 text-gray-900 font-semibold bg-white">
                    {areas.map(a => <option key={a} value={a}>{a}, Varanasi</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Buyer Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[{ id: 'male', label: 'Male (7%)' }, { id: 'female', label: 'Female (6-7%)' }, { id: 'joint', label: 'Joint (6.5%)' }].map(opt => (
                      <button key={opt.id} onClick={() => setGender(opt.id)} className={`py-3 px-2 rounded-xl text-sm font-semibold border transition-all ${gender === opt.id ? 'bg-green-600 text-white border-green-600 shadow-md' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}`}>{opt.label}</button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Location Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[{ id: 'urban', icon: Building2, label: 'Urban (Nagar Nigam)' }, { id: 'rural', icon: Wheat, label: 'Rural (Gram Panchayat)' }].map(opt => (
                      <button key={opt.id} onClick={() => setLocationType(opt.id)} className={`py-3 px-2 rounded-xl text-sm font-semibold border transition-all ${locationType === opt.id ? 'bg-emerald-700 text-white border-emerald-700 shadow-sm' : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'}`}><span className="inline-flex items-center justify-center gap-1.5"><opt.icon className="h-4 w-4" />{opt.label}</span></button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3.5">
              <ShieldAlert className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900 leading-relaxed">
                <strong className="block font-bold mb-1">Important: Registry Se Pehle Verification Zaruri Hai!</strong>
                Registry karwane se pehle Sale Deed chain, Khatauni, VDA approval aur Encumbrance Certificate verify karna mandatory hai. Fraud plot par stamp duty waste ho jayegi.
              </div>
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-6">
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-white sticky top-28">
              <CardHeader className="bg-gradient-to-r from-green-700 to-emerald-700 text-white p-6">
                <p className="text-xs uppercase tracking-wider font-semibold text-green-200 mb-1">Complete Registry Cost Breakdown — {area}, Varanasi</p>
                <CardTitle className="text-3xl font-extrabold">{fmt(result.totalAll)}</CardTitle>
                <p className="text-sm text-green-100 mt-1">Total Registry Charges (Govt + Other)</p>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                <div className="space-y-2.5 border-b border-gray-100 pb-4">
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Property Value</span><span className="font-bold text-gray-900">{fmt(Number(plotValue) || 0)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-500"></span>Stamp Duty ({result.stampDutyRate}%){result.concession > 0 ? ` - ₹${result.concession} concession` : ''}</span><span className="font-bold text-green-700">{fmt(result.stampDuty)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span>Registration Fee (1% max ₹20k)</span><span className="font-bold text-blue-700">{fmt(result.registrationFee)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Notary Fee</span><span className="font-bold text-gray-700">{fmt(result.notaryFee)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Deed Writing Charge (0.1%)</span><span className="font-bold text-gray-700">{fmt(result.writingCharge)}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-600">Misc (Photo, Witness, Transport)</span><span className="font-bold text-gray-700">{fmt(result.miscCharges)}</span></div>
                </div>

                <div className="bg-green-50 p-4 rounded-2xl flex justify-between items-center">
                  <div>
                    <span className="text-xs text-green-700 font-bold uppercase block">Grand Total (Property + All Charges)</span>
                  </div>
                  <span className="text-xl font-extrabold text-green-800">{fmt(result.grandTotal)}</span>
                </div>

                <div className="pt-2 flex gap-3">
                  <Button onClick={() => window.print()} variant="outline" className="flex-1 rounded-xl h-11 border-gray-300">
                    <Printer className="w-4 h-4 mr-2" /> Print
                  </Button>
                  <a href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ki%20FREE%20verification%20karwani%20hai" target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button className="w-full bg-green-600 hover:bg-green-700 rounded-xl h-11 font-bold">
                      Free Verification on WhatsApp <ArrowRight className="w-4 h-4 ml-1.5" />
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Info + FAQ */}
        <div className="mt-16 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-8">
          <h2 className="text-2xl font-bold text-gray-900">Varanasi Mein Plot/Zameen Ki Registry Ka Pura Kharcha (2026)</h2>
          <p className="text-gray-600 leading-relaxed">
            Varanasi (Kashi) mein koi bhi residential plot, commercial property ya agricultural zameen khareedne ke baad Sub-Registrar Office mein registry karwani padti hai. Registry ka kul kharcha property value ka lagbhag <strong>7% se 8.5%</strong> hota hai jo Stamp Duty, Registration Fee aur misc charges mein divide hota hai.
          </p>

          <div className="border-t pt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2"><HelpCircle className="w-5 h-5 text-green-600" /> Frequently Asked Questions</h3>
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
