import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ShieldAlert, CheckCircle2, ArrowRight, HelpCircle, PhoneCall, AlertTriangle, FileWarning, Search } from 'lucide-react'

export const metadata = {
  title: 'Property Scam & Land Fraud Database Varanasi (2026) | PropertyPass',
  description: 'Check latest real estate scams, illegal colony warnings, fake VDA layout maps, and builder frauds in Varanasi before paying token money.',
  keywords: [
    'property scam varanasi',
    'land fraud cases varanasi 2026',
    'illegal colony list varanasi',
    'fake vda layout varanasi',
    'builder fraud check varanasi'
  ],
  alternates: {
    canonical: 'https://propertypass.in/guides/property-scam-varanasi',
  },
  openGraph: {
    title: 'Property Scam & Land Fraud Database Varanasi (2026) | PropertyPass',
    description: 'Protect your land investment in Varanasi with our public property scam database and legal safety guide.',
    url: 'https://propertypass.in/guides/property-scam-varanasi',
    siteName: 'PropertyPass India',
  }
}

export default function PropertyScamDatabasePage() {
  const scamTypes = [
    {
      title: "1. Fake VDA Approval & Forged Masterplan Maps",
      desc: "Colonizers sell plots showing fake VDA layout maps with forged seal and sign. Later VDA marks the colony illegal and issues demolition notices.",
      redFlags: ["No VDA file registration number on layout map", "Map provided only on whatsapp, not certified copy", "Plot sold in agricultural zone without Section 143 conversion"],
      badge: "High Risk"
    },
    {
      title: "2. Double Bainama / Duplicate Sale Deed",
      desc: "Scammers sell the same plot to 2-3 different buyers within a short gap of 15-30 days before Dakhil Kharij (mutation) takes effect in UP Bhulekh.",
      redFlags: ["Seller delaying Dakhil Kharij paper sharing", "Missing original prior registry deeds", "Price significantly lower than circle rate"],
      badge: "Critical Risk"
    },
    {
      title: "3. Temple Trust & Nazul Land Overlap",
      desc: "Plots near temple corridors (Sarnath, Sigra Bypass, Lanka) sold as 'freehold' actually belong to old math/temple trusts.",
      redFlags: ["Registry done without Nazul clearance certificate", "Mutation pending since last owner", "Prohibition notices near plot boundary"],
      badge: "High Risk"
    },
    {
      title: "4. Fake RERA Registration Numbers",
      desc: "Builders quote fake UP RERA numbers or use a project registration number belonging to a different city/phase.",
      redFlags: ["RERA number not searchable on up-rera.in", "No escrow bank account details in agreement", "Builder refusing to show RERA QPR reports"],
      badge: "Medium Risk"
    }
  ]

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Varanasi mein kaise pata karein ki plot scam hai ya safe hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Plot verify karne ke liye 5 zaroori documents check karein: 1) Certified VDA layout map, 2) UP Bhulekh Khatauni, 3) 30-year Encumbrance Certificate (Form 15/16), 4) Section 143 permission, 5) Original Sale Deed chain."
        }
      },
      {
        "@type": "Question",
        "name": "VDA illegal colony list online kaise dekhein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "VDA official website vdavaranasi.org par illegal colonies section mein dekhein ya PropertyPass par apna plot location enter karke Instant Free Verification karwayein."
        }
      }
    ]
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />

      <section className="pt-28 pb-12 bg-gradient-to-br from-red-950 via-slate-900 to-green-950 text-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Badge className="bg-red-500/20 text-red-300 border-red-500/30 mb-4 px-4 py-1 text-sm">
            🚨 Public Fraud Awareness Database 2026
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Varanasi Property Scam & Land Fraud Database (2026)
          </h1>
          <p className="text-lg text-red-100/90 max-w-2xl mx-auto leading-relaxed">
            Reported land scams, illegal VDA plotting tactics, double registry warnings & legal protection guide for Varanasi buyers.
          </p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Common Land Scams & Frauds Active in Varanasi</h2>
            <p className="text-gray-600 text-sm">Recognize the top red flags before paying any token amount or advance payment to colonizers/sellers.</p>
          </div>

          <div className="space-y-6">
            {scamTypes.map((scam, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-gray-900">{scam.title}</h3>
                  <Badge className="bg-red-100 text-red-800 text-xs">{scam.badge}</Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{scam.desc}</p>
                <div className="bg-white p-4 rounded-xl border border-gray-200">
                  <span className="text-xs font-bold text-red-700 uppercase tracking-wider block mb-2">🚩 Key Red Flags to Watch:</span>
                  <ul className="space-y-1">
                    {scam.redFlags.map((flag, idx) => (
                      <li key={idx} className="text-xs text-gray-700 flex items-center gap-2">
                        <span className="text-red-500 font-bold">•</span> {flag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Related Links */}
          <div className="p-6 bg-green-50 rounded-2xl border border-green-200">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Check Specific Fraud Protection Guides</h3>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <Link href="/guides/fake-layout-varanasi" className="p-3 bg-white rounded-xl border border-gray-200 text-green-700 hover:border-green-500 font-semibold flex items-center justify-between">
                Fake VDA Layout Map Checker Guide <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/guides/illegal-colonies-varanasi" className="p-3 bg-white rounded-xl border border-gray-200 text-green-700 hover:border-green-500 font-semibold flex items-center justify-between">
                Varanasi Illegal Colonies Warning List <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* FAQs */}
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

          {/* WhatsApp CTA */}
          <div className="bg-gradient-to-br from-green-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 md:p-10 shadow-2xl text-center max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl font-extrabold">Is Your Target Plot Legal & Safe?</h3>
            <p className="text-gray-300 text-sm">
              Send plot details or layout map copy on WhatsApp. PropertyPass legal team will run a <span className="text-green-400 font-bold">100% FREE Scam Check</span> for you.
            </p>
            <a href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apne%20plot%20ka%20FREE%20scam%20aur%20legality%20check%20karwana%20hai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-black px-8 py-4 rounded-xl shadow-xl transition-all">
              Check Plot Safety on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
