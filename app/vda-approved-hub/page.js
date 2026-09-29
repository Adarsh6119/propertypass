import React from 'react'
import Link from 'next/link'
import {
  Shield,
  CheckCircle2,
  FileCheck,
  MapPin,
  Phone,
  ExternalLink,
  Info,
  ChevronRight,
  Search,
  ArrowRight,
  LayoutGrid,
  Building2,
  Calendar,
  AlertCircle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LivePropertyGrid from '@/app/components/LivePropertyGrid'
import StaticPropertyList from '@/app/components/StaticPropertyList'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import StickyLeadBar from '@/app/components/StickyLeadBar'
import { getInitialProperties } from '@/app/data/properties-data'

export const metadata = {
    title: 'VDA Approved Properties Varanasi 2026 | 474 New Layouts Verified | PropertyPass',
    description: 'Browse 100% VDA approved plots, flats & land in Varanasi. 474 new layout approvals verified from official vdavns.com records. Zero fraud risk. Direct owner contact.',
    keywords: ['vda approved plots varanasi', 'vda approved properties varanasi 2026', 'varanasi development authority plots', 'vda layout varanasi'],
    robots: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
    },
    alternates: {
        canonical: 'https://propertypass.in/vda-approved-hub',
    },
    openGraph: {
        title: 'VDA Approved Properties Varanasi 2026 | PropertyPass',
        description: 'Browse 100% VDA approved and verified properties in Varanasi. 474 new layout approvals.',
        url: 'https://propertypass.in/vda-approved-hub',
        siteName: 'PropertyPass India',
        locale: 'en_IN',
        type: 'website',
    },
}

export default async function VDAApprovedHub() {
  const lastUpdated = "25 February 2026";
  const initialProperties = await getInitialProperties()

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How to verify VDA approval status online?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can verify any property approval by visiting the official Varanasi Development Authority portal at vdavns.com and entering the layout approval number or project name."
        }
      },
      {
        "@type": "Question",
        "name": "Why is VDA approval important for plots in Varanasi?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "VDA approval ensures that the layout is legal, follows zoning laws, and will have access to government-provided infrastructure like roads, drainage, and electricity."
        }
      }
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "PropertyPass.in - VDA Approved Hub",
    "image": "https://propertypass.in/logo.png",
    "@id": "",
    "url": "https://propertypass.in/vda-approved-hub",
    "telephone": "+918400565666",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Sigra",
      "addressLocality": "Varanasi",
      "postalCode": "221001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.3176,
      "longitude": 82.9739
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Navbar />

      {/* Trust Bar */}
      <div className="mt-[73px] bg-green-600 text-white py-2 text-center text-sm font-medium z-40 border-b border-green-700">
        <div className="container mx-auto px-4 flex items-center justify-center gap-2">
          <Shield className="h-4 w-4 fill-white text-green-600" />
          <span>Varanasi ka No.1 VDA Approved Properties Portal | 100% Official Records</span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 pb-16 bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6 text-left">
              <Badge className="bg-green-100 text-green-700 px-4 py-2 border-none font-bold text-xs uppercase tracking-wider animate-pulse">
                🏆 474 New VDA Approvals (2025-2026)
              </Badge>

              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Varanasi ka No.1 <span className="text-green-600">VDA Approved</span> Properties Portal
              </h1>

              <p className="text-lg text-gray-600 font-medium">
                Only 100% Official VDA Approved & Verified Properties | Zero Risk | Direct from <span className="text-green-600 font-semibold">vdavns.com</span> records.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="flex items-center gap-3 px-5 py-3 bg-white border border-gray-200 rounded-xl shadow-sm">
                  <FileCheck className="h-5 w-5 text-green-600" />
                  <span className="text-xs font-bold text-gray-900">Official vdavns.com Records Verified</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <BuyerLeadForm localityName="Varanasi VDA Hub" variant="compact" />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Layouts Table */}
      <section id="latest" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold flex items-center justify-center gap-3">
              <Calendar className="h-8 w-8 text-[#15803d]" />
              New VDA Approvals (Feb 2026)
            </h2>
            <p className="text-slate-600">
              As per VDA records dated Feb 2026 – 474 new approvals in the last 4 months. Below are the top verified layouts currently available for investment.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="p-6 font-bold text-sm uppercase tracking-wider !text-white">Project Name</th>
                    <th className="p-6 font-bold text-sm uppercase tracking-wider !text-white">Location</th>
                    <th className="p-6 font-bold text-sm uppercase tracking-wider !text-white">Approval Date</th>
                    <th className="p-6 font-bold text-sm uppercase tracking-wider !text-white">Official Status</th>
                    <th className="p-6 font-bold text-sm uppercase tracking-wider !text-white">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 italic">
                  {[
                    { name: "Kashi Greens Ph-3", area: "Pindra", date: "Jan 12, 2026", status: "100% Verified" },
                    { name: "Varuna View Residency", area: "Shivpur", date: "Feb 05, 2026", status: "Recently Added" },
                    { name: "Airport City Extension", area: "Babatpur", date: "Nov 28, 2025", status: "100% Verified" },
                    { name: "Smart City Township", area: "Ring Road", date: "Dec 30, 2025", status: "Documented" },
                    { name: "Ganga Enclave", area: "Mughalsarai", date: "Feb 15, 2026", status: "Fresh Approval" }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors group">
                      <td className="p-6 font-bold text-slate-900 group-hover:text-[#15803d]">{row.name}</td>
                      <td className="p-6 text-slate-600 flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-red-500" />
                        {row.area}, Varanasi
                      </td>
                      <td className="p-6 text-slate-500">{row.date}</td>
                      <td className="p-6">
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none px-3 py-1 flex items-center w-fit gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          {row.status}
                        </Badge>
                      </td>
                      <td className="p-6">
                        <span className="text-[#15803d] font-bold flex items-center gap-1 uppercase text-xs tracking-widest">
                          View Documents <ExternalLink className="h-3 w-3" />
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-slate-900 p-4 text-center">
              <p className="text-slate-400 text-sm">Showing top 5 of 474 approvals. Updated every Sunday at 10:00 AM.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Admin Verified Properties Grid */}
      <LivePropertyGrid locality="" localityName="Varanasi (All Localities)" initialProperties={initialProperties} />
      <StaticPropertyList properties={initialProperties} localityName="Varanasi (All Localities)" />

      {/* Why Choose VDA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center italic">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#15803d]">Why Choose Only VDA Approved Properties?</h2>
              <p className="text-lg text-slate-600">Buying property in Varanasi without VDA approval is the biggest financial risk. Stay safe with verified listings.</p>

              <ul className="space-y-6">
                {[
                  { title: "100% Legal Safety", desc: "No risk of bulldozer action or demolition by local authorities." },
                  { title: "Easy Bank Loans", desc: "Almost all PSU banks like SBI and PNB provide loans easily for VDA layouts." },
                  { title: "Assured Infrastructure", desc: "Guaranteed roads, electricity lines, and sewage management from VDA." },
                  { title: "Resale Value", desc: "VDA approved plots appreciate 3x faster than non-approved agricultural plots." },
                  { title: "Direct Verification", desc: "All our listings are verifiable directly on vdavns.com portals." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 p-4 rounded-xl border border-slate-50 hover:border-green-100 hover:bg-green-50/50 transition-all">
                    <div className="w-10 h-10 bg-[#15803d] rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900">{item.title}</h3>
                      <p className="text-slate-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-green-600/10 rounded-[2rem] -rotate-3 blur-sm"></div>
              <div className="relative bg-slate-100 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white aspect-[4/5]">
                <img
                  src="https://images.pexels.com/photos/8293778/pexels-photo-8293778.jpeg"
                  alt="Construction in Varanasi"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                    <p className="text-white text-lg font-bold mb-2">Did You Know?</p>
                    <p className="text-white/80 text-sm">Over 1,200+ illegal constructions were sealed in Varanasi last year. Always check for the <span className="text-green-400 font-bold uppercase">VDA SEAL</span> before buying.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Areas Grid */}
      <section className="py-24 bg-slate-900 text-white italic">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-extrabold tracking-tight">VDA Approved Hub: Top Trending Localities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Explore fresh VDA layouts in the most high-growth areas of Varanasi. Updated Feb 2026.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Pindra", slug: "pindra", count: 42, color: "from-green-500 to-emerald-600" },
              { name: "Shivpur", slug: "shivpur", count: 28, color: "from-blue-500 to-indigo-600" },
              { name: "Babatpur", slug: "babatpur", count: 15, color: "from-orange-500 to-red-600" },
              { name: "Mughalsarai", slug: "mughalsarai", count: 12, color: "from-purple-500 to-violet-600" },
              { name: "Sarnath", slug: "sarnath", count: 18, color: "from-emerald-500 to-green-600" },
              { name: "Ring Road", slug: "ring-road", count: 35, color: "from-rose-500 to-pink-600" }
            ].map((area, i) => (
              <Card key={i} className="bg-slate-800 border-none hover:translate-y-[-10px] transition-all duration-300 overflow-hidden group">
                <CardHeader className="p-0">
                  <div className={`h-2 text-white bg-gradient-to-r ${area.color}`}></div>
                </CardHeader>
                <CardContent className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-3 bg-slate-700 rounded-xl group-hover:bg-[#15803d] transition-colors">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <Badge className="bg-white/10 text-white border-white/20">{area.count} Listings</Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-white uppercase">{area.name}</h3>
                  <p className="text-slate-400 text-sm">Official VDA Layouts verified as of Feb 25, 2026 records.</p>
                  <Link href={`/vda-approved-properties/${area.slug}`} className="w-full bg-slate-700 hover:bg-[#15803d] group-hover:shadow-lg group-hover:shadow-green-900/40 border-none transition-all inline-flex items-center justify-center h-10 rounded-md px-4 text-sm font-medium text-white">
                    Explore Area <ChevronRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-slate-900 decoration-[#15803d]">Frequently Asked Questions</h2>

          <div className="grid gap-6">
            {[
              { q: "How can I verify a VDA layout number?", a: "Match the layout number with official PDF lists on vdavns.com or visit the VDA office in Varanasi for a physical cross-check." },
              { q: "Is PropertyPass.in affiliated with VDA?", a: "We are an independent verification portal that cross-matches property data with official VDA records for buyer transparency." },
              { q: "Why are some plots cheaper in Shivpur but not VDA approved?", a: "Non-approved plots are often agricultural land being sold illegally. Avoid them to escape future litigation/demolition." },
              { q: "What documents are needed for VDA approval?", a: "Sale Deed, 143 conversion (if applicable), Draft Layout Plan, and owner identification documents are primary." },
              { q: "Can I get a home loan on non-VDA plots?", a: "Generally, no. Nationalized banks only provide loans for RERA and VDA/LDA approved projects." },
              { q: "What is the Pindra VDA layout trend for 2026?", a: "Pindra is seeing high growth due to Airport expansion, with 40+ new approvals in last 3 months." },
              { q: "How to update a listing on PropertyPass?", a: "Builders can submit their layout maps and approval letters for verification via the 'Submit Project' CTA." },
              { q: "Is every listing on this hub 100% safe?", a: "Yes, we only list projects that have passed our 3-step VDA confirmation check." }
            ].map((faq, i) => (
              <Card key={i} className="border border-slate-100 hover:shadow-md transition-shadow">
                <CardHeader className="cursor-pointer">
                  <CardTitle className="text-lg font-bold flex gap-3 text-slate-800">
                    <span className="text-[#15803d]">Q.</span>
                    {faq.q}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 pl-8 leading-relaxed border-l-2 border-green-200">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA for Builders */}
          <div className="mt-20 p-10 bg-gradient-to-br from-[#15803d] to-green-900 rounded-[2.5rem] text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Building2 className="w-32 h-32" />
            </div>
            <h3 className="text-3xl font-bold mb-4">Are You a Builder?</h3>
            <p className="text-green-100 text-lg mb-8 max-w-xl mx-auto">Submit your VDA details and get the <span className="font-bold underline decoration-white underline-offset-4">VERIFIED</span> badge on your project for FREE.</p>
            <Link href="/add-property" className="inline-flex items-center bg-white text-[#15803d] hover:bg-slate-100 h-14 px-10 text-lg font-extrabold rounded-2xl shadow-xl">
              Submit Your VDA Project FREE
            </Link>
          </div>
        </div>
      </section>

      <StickyLeadBar localityName="Varanasi" />
      <Footer />
    </div>
  )
}
