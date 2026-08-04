import Header from '@/app/components/Header'
import Footer from '@/app/components/Footer'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle2, ArrowRight, BookOpen, Calendar, Clock, User, HelpCircle, FileText } from 'lucide-react'

export const metadata = {
  title: 'Mutation Process in Varanasi (Dakhil Kharij) 2026 — Step-by-Step Guide | PropertyPass',
  description: 'Learn how to complete property mutation (Dakhil Kharij) in Varanasi online via UP Bhulekh portal, Tehsil fees, timelines & documents required.',
  openGraph: {
    title: 'Dakhil Kharij Process Varanasi (2026) | PropertyPass',
    description: 'Complete step-by-step guide for land mutation in Varanasi.',
    url: 'https://propertypass.in/blog/mutation-process-varanasi',
  },
  alternates: {
    canonical: 'https://propertypass.in/blog/mutation-process-varanasi',
  }
}

export default function MutationArticlePage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Mutation Process in Varanasi (Dakhil Kharij) 2026 — Complete Guide",
    "author": {
      "@type": "Person",
      "name": "Adarsh",
      "jobTitle": "Property Legal Advisor"
    },
    "publisher": {
      "@type": "Organization",
      "name": "PropertyPass",
      "url": "https://propertypass.in"
    },
    "datePublished": "2026-02-01",
    "dateModified": "2026-08-04"
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Dakhil Kharij (Mutation) kitne din mein hota hai Varanasi mein?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Uncontested registry cases mein Dakhil Kharij (mutation) 35 se 45 din ke andar SDM/Tehsildar court dwara UP Bhulekh portal par update ho jaata hai."
        }
      },
      {
        "@type": "Question",
        "name": "Dakhil kharij ke liye zaruri documents kya hain?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "1) Registered Sale Deed (Bainama) copy, 2) Buyer & Seller Aadhaar, 3) Stamp Duty Challan receipt, 4) Tehsil Court Application Form."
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
            📜 Land Registry Legal Guide
          </Badge>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">
            Mutation Process in Varanasi (Dakhil Kharij) 2026 — Complete Step-by-Step Guide
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-300 border-t border-white/10 pt-6">
            <span className="flex items-center gap-2">
              <User className="w-4 h-4 text-green-400" /> By Legal Team @ PropertyPass
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-green-400" /> Updated August 2026
            </span>
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-green-400" /> 6 min read
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl p-8 md:p-14 shadow-sm border border-gray-100 space-y-8 text-gray-800 leading-relaxed">
          <p className="text-lg leading-relaxed text-gray-700">
            Registry karwane ke baad zameen aapki tabhi maani jaati hai jab revenue records (UP Bhulekh Khatauni) par aapka naam darj ho jaye. Iss process ko <strong>Dakhil Kharij (Mutation)</strong> kehte hain.
          </p>

          <h2 className="text-2xl font-bold text-gray-900">Step-by-Step Dakhil Kharij Process in Varanasi</h2>

          <div className="space-y-4">
            <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center flex-shrink-0">1</div>
              <div>
                <h4 className="font-bold text-gray-900">Automatic Intimation from Sub-Registrar</h4>
                <p className="text-sm text-gray-600">Sub-Registrar office se sale deed ki digital copy Tehsil court ko bheji jaati hai.</p>
              </div>
            </div>

            <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center flex-shrink-0">2</div>
              <div>
                <h4 className="font-bold text-gray-900">Public Proclamation Notice (Ishthaar)</h4>
                <p className="text-sm text-gray-600">Tehsildar office 30 din ka public notice jaari karta hai kisi bhi objection (aapattee) ke liye.</p>
              </div>
            </div>

            <div className="p-5 bg-green-50 rounded-2xl border border-green-100 flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-green-600 text-white font-bold flex items-center justify-center flex-shrink-0">3</div>
              <div>
                <h4 className="font-bold text-gray-900">Entry in Khatauni (UP Bhulekh Update)</h4>
                <p className="text-sm text-gray-600">No objection milne par Tehsildar order pass karta hai aur Khatauni me naya naam darj ho jata hai.</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 text-white p-8 rounded-3xl space-y-4 mt-8">
            <h3 className="text-xl font-bold">Checking Plot Documents Before Purchase?</h3>
            <p className="text-gray-300 text-sm">
              Use PropertyPass free document checking tool to ensure previous seller's Dakhil Kharij is 100% complete.
            </p>
            <a href="/plot-verification-varanasi">
              <Button className="bg-green-500 hover:bg-green-600 text-white font-bold rounded-xl h-11 px-6">
                Verify Seller Khatauni Free <ArrowRight className="w-4 h-4 ml-1.5" />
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
