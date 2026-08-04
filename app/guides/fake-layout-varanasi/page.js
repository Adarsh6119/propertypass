import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, HelpCircle, ShieldAlert, FileSearch, Info } from 'lucide-react'

export const metadata = {
  title: 'How to Spot Fake VDA Layout Maps in Varanasi (2026) | PropertyPass',
  description: 'Learn how to verify whether a plot layout map is genuine VDA approved or fake before paying booking amount in Varanasi.',
  keywords: [
    'fake vda layout varanasi',
    'how to check vda approval map',
    'vda approved plot check online',
    'unapproved layout scam varanasi'
  ],
  alternates: {
    canonical: 'https://propertypass.in/guides/fake-layout-varanasi',
  },
  openGraph: {
    title: 'How to Spot Fake VDA Layout Maps in Varanasi | PropertyPass',
    description: 'Protect yourself from forged VDA layout maps and unapproved colony plotting in Varanasi.',
    url: 'https://propertypass.in/guides/fake-layout-varanasi',
  }
}

export default function FakeLayoutGuidePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Asli VDA Layout Map pe kya kya check karein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Genuine VDA approved map par: 1) VDA File/Letter Number, 2) Official Seal & Signature of Town Planner, 3) Khasra/Gata Numbers listed on map, 4) VDA Master Plan 2031 land-use zoning approval code hota hai."
        }
      },
      {
        "@type": "Question",
        "name": "Fake map aur Genuine map mein farak kaise samjhein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Fake map aksar computer par design kiya naya colored layout hota hai bina kisi VDA dispatch number ya official watermarked seal ke. Always ask for the certified copy issued by VDA office."
        }
      }
    ]
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Header />

      <section className="pt-28 pb-12 bg-gradient-to-br from-green-950 via-slate-900 to-green-900 text-white">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-4 px-4 py-1 text-sm">
            🗺️ VDA Layout Map Authentication Guide
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            How to Spot Fake VDA Layout Maps in Varanasi (2026)
          </h1>
          <p className="text-lg text-green-100/90 max-w-2xl mx-auto leading-relaxed">
            Step-by-step verification process to distinguish authentic Varanasi Development Authority (VDA) maps from forged colonizer drawings.
          </p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5 Steps to Verify VDA Layout Map Authenticity</h2>
            <div className="space-y-4">
              <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center flex-shrink-0">1</div>
                <div>
                  <h4 className="font-bold text-gray-900">Check VDA Dispatch / Letter Number</h4>
                  <p className="text-sm text-gray-600">Every approved layout map has a unique VDA file reference number (e.g. VDA/BP/2024/XXXX). Verify this file number on the VDA online portal.</p>
                </div>
              </div>

              <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center flex-shrink-0">2</div>
                <div>
                  <h4 className="font-bold text-gray-900">Verify Khasra & Gata Numbers</h4>
                  <p className="text-sm text-gray-600">Ensure your plot's specific Khasra number is explicitly mentioned inside the approved layout boundary table.</p>
                </div>
              </div>

              <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center flex-shrink-0">3</div>
                <div>
                  <h4 className="font-bold text-gray-900">Road Width & Park Open Space Clearance</h4>
                  <p className="text-sm text-gray-600">VDA approved layouts require minimum 30-40 ft main access roads and mandatory green park area. Private fake maps shrink roads to 20 ft to maximize plot sales.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl text-center space-y-4">
            <h3 className="text-xl font-bold">Have a VDA Map Copy to Check?</h3>
            <p className="text-gray-300 text-sm">Send your layout map image on WhatsApp. PropertyPass team will cross-verify with official VDA Masterplan archives for free.</p>
            <a href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20mujhe%20apna%20VDA%20layout%20map%20verify%20karwana%20hai" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3 rounded-xl">
              Verify Layout Map on WhatsApp →
            </a>
          </div>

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
