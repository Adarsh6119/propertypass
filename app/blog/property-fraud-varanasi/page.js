import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ShieldAlert, CheckCircle2, ArrowRight, BookOpen, Calendar, Clock, User, HelpCircle } from 'lucide-react'

export const metadata = {
  title: 'Property Fraud Cases in Varanasi (2026) — How to Protect Your Investment | PropertyPass',
  description: 'Learn about common real estate and land frauds in Varanasi including fake VDA approvals, double registry, 143 conversion scams & how to verify plot legal safety.',
  openGraph: {
    title: 'Property Fraud Cases in Varanasi (2026) | PropertyPass',
    description: 'How to protect yourself from land disputes and real estate fraud in Varanasi.',
    url: 'https://propertypass.in/blog/property-fraud-varanasi',
  },
  alternates: {
    canonical: 'https://propertypass.in/blog/property-fraud-varanasi',
  }
}

export default function PropertyFraudArticlePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Property Fraud Cases in Varanasi 2026 — How to Protect Yourself",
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
    "datePublished": "2026-01-15",
    "dateModified": "2026-08-04"
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Varanasi mein sabse zyadatar property fraud kaise hote hain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Varanasi mein sabse jyada frauds: 1) Unapproved VDA illegal colonies, 2) Ek hi plot ki multiple registries (Double Bainama), 3) Section 143 (non-agricultural) permission ke bina kheti ki zameen bechna."
        }
      },
      {
        "@type": "Question",
        "name": "Fraud plot lene se kaise bachein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Advance/Token money dene se pehle 30 saal ki Encumbrance Certificate (EC), UP Bhulekh Khatauni aur VDA Master Plan Map align karein."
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
      <section className="pt-32 pb-16 bg-gradient-to-br from-red-950 via-slate-900 to-green-950 text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Badge className="bg-red-500/20 text-red-300 border-red-500/30 mb-6 px-4 py-1 text-sm">
            🚨 Buyer Protection & Fraud Awareness Guide
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">
            Property Fraud Cases in Varanasi (2026) — Complete Guide to Protecting Your Investment
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 border-t border-white/10 pt-6">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-green-400" /> By Legal Team @ PropertyPass
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-green-400" /> Updated August 2026
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-400" /> 8 min read
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 md:p-14 shadow-sm border border-gray-100 space-y-10 text-gray-800 leading-relaxed">
          {/* Intro Box */}
          <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-2xl text-red-950 space-y-2">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <ShieldAlert className="w-5 h-5 text-red-600" /> According to District Court Data:
            </h3>
            <p className="text-sm leading-relaxed">
              Over 65% of active civil land disputes in Varanasi stem from illegal layouts, unapproved VDA plots, and forged ownership deeds. Learn how to spot red flags before paying any token money.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Top 4 Common Property Frauds Reported in Varanasi
            </h2>

            <div className="space-y-6 mt-6">
              <div className="p-6 bg-slate-50 rounded-2xl border">
                <h3 className="text-lg font-bold text-gray-900 mb-2">1. Illegal VDA Colonies (Unapproved Layouts)</h3>
                <p className="text-sm text-gray-600">
                  Colonizers sell plots in agricultural zones without obtaining Varanasi Development Authority (VDA) master plan layout approval. Later, VDA marks these as unapproved and issues demolition/sealing notices.
                </p>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border">
                <h3 className="text-lg font-bold text-gray-900 mb-2">2. Double Registry (Ek Plot Ke Do Bainame)</h3>
                <p className="text-sm text-gray-600">
                  Fraudulent sellers issue registries to two separate buyers by exploiting delays in mutation (Dakhil Kharij) records.
                </p>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border">
                <h3 className="text-lg font-bold text-gray-900 mb-2">3. Missing Section 143/80 Permission</h3>
                <p className="text-sm text-gray-600">
                  Selling agricultural land for residential housing without SDM Section 143 non-agricultural conversion permission.
                </p>
              </div>

              <div className="p-6 bg-slate-50 rounded-2xl border">
                <h3 className="text-lg font-bold text-gray-900 mb-2">4. Fake Encumbrance / Mortgaged Land</h3>
                <p className="text-sm text-gray-600">
                  Selling plots that are mortgaged to bank loans without clearing the bank NOC.
                </p>
              </div>
            </div>
          </div>

          {/* Solution CTA */}
          <div className="bg-gradient-to-r from-green-800 to-emerald-900 text-white p-8 rounded-3xl space-y-4">
            <h3 className="text-2xl font-bold">Don't Take Risks with Your Life Savings</h3>
            <p className="text-green-100 text-sm">
              PropertyPass conducts complete 100% legal document screening & VDA approval checks for any plot in Varanasi. First check is FREE.
            </p>
            <a href="/plot-verification-varanasi" className="inline-block pt-2">
              <Button className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl h-12 px-6">
                Verify Your Plot Free Now <ArrowRight className="w-4 h-4 ml-2" />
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
