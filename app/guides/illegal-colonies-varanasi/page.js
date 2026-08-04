import Link from 'next/link'
import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ShieldAlert, AlertOctagon, HelpCircle, ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react'

export const metadata = {
  title: 'Illegal Colonies List in Varanasi (2026) — Unapproved Plot Warning | PropertyPass',
  description: 'Check official VDA warnings regarding illegal colonies, unapproved plotting zones & red-flagged land in Varanasi before buying.',
  keywords: [
    'illegal colonies varanasi',
    'vda unapproved colony list varanasi 2026',
    'illegal plotting list varanasi',
    'vda demolition warning varanasi'
  ],
  alternates: {
    canonical: 'https://propertypass.in/guides/illegal-colonies-varanasi',
  },
  openGraph: {
    title: 'Illegal Colonies List in Varanasi (2026) | PropertyPass',
    description: 'Avoid buying plots in unapproved VDA illegal colonies in Varanasi.',
    url: 'https://propertypass.in/guides/illegal-colonies-varanasi',
  }
}

export default function IllegalColoniesGuidePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Kya illegal colony mein registry ho sakti hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Haan, Sub-Registrar Office mein registry (Bainama) ho jaati hai kyunki registrar office zameen ki ownership dekhta hai VDA map approval nahi. Par registry hone ke bawajood VDA illegal colony mein makan banane par demolition notice bhej sakta hai."
        }
      },
      {
        "@type": "Question",
        "name": "Illegal colony ko legal kaise karwayein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "VDA dwara Shamank (regularization) scheme ke under colonizer ya plot owners dwara development charges aur compounding fees pay karke layout regularized karwaya ja sakta hai."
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
            🛑 VDA Red-Flag Warning Guide
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4 tracking-tight">
            Illegal Colonies & Unapproved Plotting List Varanasi (2026)
          </h1>
          <p className="text-lg text-red-100/90 max-w-2xl mx-auto leading-relaxed">
            Understand why buying plots in unapproved colonies risks VDA demolition notices, electricity connection refusal & bank loan rejection.
          </p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 space-y-8">
          <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-2xl text-red-950 space-y-2">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-600" /> Key Warning for Varanasi Buyers:
            </h3>
            <p className="text-sm leading-relaxed">
              Registrar Office mein registry hona VDA Approval ki guarantee NAHI hai. Sub-Registrar sirf stamp duty aur Bainama karta hai. Pura land VDA Master Plan 2031 ke under residential zone me approved hona mandatory hai.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4 Major Dangers of Buying Plot in Illegal Colonies</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 bg-slate-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">1. VDA Demolition & Sealing Notice</h4>
                <p className="text-xs text-gray-600">VDA under Section 27/28 issues sealing or demolition orders on unapproved construction.</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">2. Zero Bank Loan Support</h4>
                <p className="text-xs text-gray-600">Nationalized and private banks (SBI, HDFC, ICICI) strictly refuse home construction loans on unapproved plots.</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">3. Electricity & Municipal Meter Delay</h4>
                <p className="text-xs text-gray-600">Nagar Nigam & UPVCL refuse permanent meter connections without VDA approved map clearance.</p>
              </div>
              <div className="p-5 bg-slate-50 rounded-2xl border">
                <h4 className="font-bold text-gray-900 mb-1">4. Poor Resale Liquidity</h4>
                <p className="text-xs text-gray-600">Smart buyers avoid unapproved colonies, causing property value stagnation or distress sale losses.</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-950 via-gray-900 to-slate-900 text-white rounded-3xl p-8 shadow-xl text-center space-y-4">
            <h3 className="text-xl font-bold">Check If Your Proposed Colony is VDA Approved</h3>
            <p className="text-gray-300 text-sm">Send your colony name or plot location on WhatsApp for an instant free VDA status lookup.</p>
            <a href="https://wa.me/918400565666?text=Hi%20PropertyPass,%20kya%20ye%20colony%20VDA%20approved%20hai?" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white font-bold px-6 py-3 rounded-xl">
              Check Colony VDA Approval on WhatsApp →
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
