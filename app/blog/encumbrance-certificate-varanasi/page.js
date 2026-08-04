import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, Calendar, Clock, User, HelpCircle, FileCheck } from 'lucide-react'

export const metadata = {
  title: 'How to Check Encumbrance Certificate in Varanasi Online (2026) | PropertyPass',
  description: 'Step-by-step guide to download Encumbrance Certificate (EC Form 15/16) in Varanasi via IGRS UP portal before buying a plot.',
  openGraph: {
    title: 'Encumbrance Certificate Guide Varanasi | PropertyPass',
    description: 'Check non-encumbrance status of any Varanasi land online.',
    url: 'https://propertypass.in/blog/encumbrance-certificate-varanasi',
  },
  alternates: {
    canonical: 'https://propertypass.in/blog/encumbrance-certificate-varanasi',
  }
}

export default function EncumbranceArticlePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "How to Check Encumbrance Certificate (EC) in Varanasi Online",
    "author": {
      "@type": "Person",
      "name": "Adarsh",
      "jobTitle": "Property Verification Specialist"
    },
    "publisher": {
      "@type": "Organization",
      "name": "PropertyPass",
      "url": "https://propertypass.in"
    },
    "datePublished": "2026-02-10",
    "dateModified": "2026-08-04"
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Encumbrance Certificate (EC) kya hota hai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Encumbrance Certificate (Barabandi Praman Patra) proof hota hai ki zameen par koi bank loan, court case ya purana baki karz nahi hai."
        }
      },
      {
        "@type": "Question",
        "name": "EC online IGRS UP par kaise nikalein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "igrsup.gov.in portal par jaakar 'Bhar-Mukti Praman Patra / Shodh Praman Patra' option par click karke Tehsil, Village aur Khata number darj karke 12-30 saal ki report nikal sakte hain."
        }
      }
    ]
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />

      {/* Hero Header */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-green-950 via-green-900 to-emerald-900 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Badge className="bg-green-500/20 text-green-300 border-green-500/30 mb-6 px-4 py-1 text-sm">
            🔍 Property Title Verification Guide
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">
            How to Check Encumbrance Certificate (EC) in Varanasi Online (2026)
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 border-t border-white/10 pt-6">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-green-400" /> By Legal Team @ PropertyPass
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-green-400" /> Updated August 2026
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-400" /> 5 min read
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 md:p-14 shadow-sm border border-gray-100 space-y-8 text-gray-800 leading-relaxed">
          <p className="text-lg leading-relaxed text-gray-700">
            Varanasi me kisi bhi plot ya zameen ko khareedne se pehle sabse zaruri certificate <strong>Encumbrance Certificate (EC)</strong> hota hai. Ye is baat ka saboot hota hai ki zameen kisi bank me pledged/mortgaged nahi hai aur na hi ispar koi tisra vyakti legal claim kar raha hai.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">Difference Between Form 15 and Form 16</h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-5 bg-green-50 rounded-2xl border border-green-200">
              <h4 className="font-bold text-green-900 text-lg mb-1">Form 15 (Encumbrance Registered)</h4>
              <p className="text-sm text-gray-600">Agar pichle 12-30 saalon me zameen par koi loan, registry ya dispute hua hai to Form 15 par saare transaction details mention hote hain.</p>
            </div>
            <div className="p-5 bg-emerald-50 rounded-2xl border border-emerald-200">
              <h4 className="font-bold text-emerald-900 text-lg mb-1">Form 16 (Nil Encumbrance)</h4>
              <p className="text-sm text-gray-600">Agar zameen par zero karz aur zero dispute hai to Sub-Registrar Form 16 (Nil Encumbrance Certificate) issue karta hai.</p>
            </div>
          </div>

          <div className="bg-green-600 text-white p-8 rounded-3xl space-y-4 mt-8">
            <h3 className="text-2xl font-bold">Get Instant Encumbrance Verification Report</h3>
            <p className="text-green-100 text-sm">
              PropertyPass verifies IGRS UP EC records and delivers a 100% legal clearance report for your plot.
            </p>
            <a href="/plot-verification-varanasi">
              <Button className="bg-gray-950 hover:bg-black text-white font-bold rounded-xl h-12 px-6">
                Verify EC Free Now <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </a>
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
        </div>
      </article>

      <Footer />
    </div>
  )
}
