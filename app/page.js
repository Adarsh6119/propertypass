import Link from 'next/link'
import {
  Building2, Users, ArrowRight, ArrowUpRight, BadgeCheck, TrendingUp,
  IndianRupee, MapPin, Calculator, Search, ClipboardCheck, Landmark, ScrollText
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AuthRedirect from '@/components/AuthRedirect'
import StaticPropertyList from '@/app/components/StaticPropertyList'
import { getInitialProperties } from '@/app/data/properties-data'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'
import HomeSearch from '@/components/HomeSearch'
import { localities } from '@/app/data/localities'

export const revalidate = 60; // ISR: revalidate every 60 seconds so new DB properties show up quickly

export const metadata = {
  title: 'Plot Verification in Varanasi | RERA & VDA Approved Property Check — PropertyPass',
  description: 'Free plot verification in Varanasi ✅ Check VDA approval, RERA status, circle rate & land records online. 500+ plots verified. Protect your investment with PropertyPass — Varanasi\'s #1 property verification service.',
  openGraph: {
    title: 'Plot Verification Varanasi | PropertyPass',
    description: 'Varanasi\'s most trusted property verification service. Check VDA approval, RERA status, circle rate & land records. 500+ plots verified. First check FREE.',
    url: 'https://propertypass.in',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plot Verification Varanasi | PropertyPass',
    description: 'Varanasi\'s most trusted property verification service. 500+ plots verified. First check FREE.',
  },
  alternates: {
    canonical: 'https://propertypass.in',
  },
}

const stats = [
  { value: '500+', label: 'Properties Verified', icon: Building2 },
  { value: '150+', label: 'Trusted Agents', icon: Users },
  { value: '₹50Cr+', label: 'Property Value', icon: IndianRupee },
  { value: '40%', label: 'Faster Closures', icon: TrendingUp }
]

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "PropertyPass",
  "description": "Varanasi's trusted property verification service. 100% document checks including Sale Deed, Khata, and UP RERA.",
  "url": "https://propertypass.in",
  "telephone": "+918400565666",
  "image": "https://propertypass.in/og-image.jpg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Varanasi",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "221001",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "25.3176",
    "longitude": "83.0168"
  },
  "areaServed": {
    "@type": "City",
    "name": "Varanasi"
  },
  "priceRange": "₹₹",
  "serviceType": "Property Verification",
  "sameAs": [
    "https://www.facebook.com/propertypass",
    "https://www.instagram.com/propertypass",
    "https://www.youtube.com/@propertypass"
  ]
}

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Plot Verification Service",
  "provider": {
    "@type": "LocalBusiness",
    "name": "PropertyPass"
  },
  "areaServed": {
    "@type": "City",
    "name": "Varanasi"
  },
  "serviceType": "Property Verification",
  "description": "Complete property document verification including Sale Deed, Khata, Encumbrance Certificate, RERA registration, and VDA approval status for plots in Varanasi.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "INR",
    "description": "First verification free"
  }
}

const searchLocalities = localities
  .map((loc) => ({ name: loc.name, slug: loc.slug.replace('-varanasi', '').trim() }))
  .sort((a, b) => a.name.localeCompare(b.name))

const quickLinks = [
  { href: '/residential-plot-in-varanasi', label: 'Residential Plots' },
  { href: '/commercial-plot-in-varanasi', label: 'Commercial Plots' },
  { href: '/vda-approved-plot-in-varanasi', label: 'VDA Approved Plots' },
  { href: '/nagar-nigam-plots-in-varanasi', label: 'Nagar Nigam Plots' },
  { href: '/plots-under-20-lakh-varanasi', label: 'Under ₹20 Lakh' },
]

const budgetLinks = [
  { href: '/plots-under-10-lakh-varanasi', label: 'Under ₹10 Lakh', note: 'Pindra, Babatpur, Raja Talab' },
  { href: '/plots-under-20-lakh-varanasi', label: 'Under ₹20 Lakh', note: 'Shivpur, Sarnath, Ring Road' },
  { href: '/plots-under-30-lakh-varanasi', label: 'Under ₹30 Lakh', note: 'Paharia, Rohania, DLW Area' },
  { href: '/plots-under-50-lakh-varanasi', label: 'Under ₹50 Lakh', note: 'Mahmoorganj, Sunderpur' },
  { href: '/plots-under-1-crore-varanasi', label: 'Under ₹1 Crore', note: 'Sigra, Lanka, Cantonment' },
]

const localityLinks = [
  'Sigra', 'Lanka', 'Shivpur', 'Sarnath', 'Babatpur', 'Rohania', 'Pindra', 'Ramnagar', 'Mahmoorganj', 'Harhua',
].map((name) => ({ name, href: `/plots-for-sale-in-${name.toLowerCase()}-varanasi` }))

const buyerTools = [
  { href: '/guides/circle-rate-varanasi-2026', icon: Landmark, title: 'Varanasi Circle Rate 2026', text: 'Area-wise government land rates for 240+ localities.' },
  { href: '/tools/stamp-duty-calculator', icon: Calculator, title: 'Stamp Duty Calculator', text: 'Registry cost for male, female and joint buyers in UP.' },
  { href: '/tools/circle-rate-finder', icon: Search, title: 'Circle Rate Finder', text: 'Look up the circle rate of any locality in seconds.' },
  { href: '/tools/document-checklist', icon: ClipboardCheck, title: 'Document Checklist', text: 'Papers to check before you pay token money.' },
  { href: '/vda-approved-hub', icon: BadgeCheck, title: 'VDA Approved Hub', text: 'Approved layouts, schemes and how to check approval.' },
  { href: '/registry-process-in-varanasi', icon: ScrollText, title: 'Registry Process', text: 'Step-by-step property registration in Varanasi.' },
]

export default async function HomePage() {
  const featuredProperties = await getInitialProperties({ featuredOnly: true })

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Auth redirect - invisible client component */}
      <AuthRedirect />
      <Navbar />

      {/* ── Hero: search first, no stock photo ─────────────────────────────── */}
      <section className="border-b border-gray-200 bg-gray-50 pt-[68px]">
        <div className="container mx-auto py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="pp-eyebrow">#1 Property Verification Platform in Varanasi</p>
            <h1 className="mt-5 text-4xl leading-[1.1] text-gray-900 md:text-[3.5rem] md:leading-[1.08]">
              Verified Plots &amp; Property in <span className="text-green-700">Varanasi</span>
            </h1>
            <p className="pp-lede mx-auto mt-5 max-w-2xl">
              Browse plots, houses and land that have been document-checked for VDA approval, RERA status,
              sale deed and land records, or get your own plot verified before you pay.
            </p>
          </div>

          <div className="mx-auto mt-9 max-w-4xl">
            <HomeSearch localities={searchLocalities} />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-gray-300 bg-white px-3.5 py-1.5 text-[13px] font-medium text-gray-700 transition-colors hover:border-green-600 hover:text-green-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-y-6 border-t border-gray-200 pt-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={i} className={`text-center ${i > 0 ? 'md:border-l md:border-gray-200' : ''}`}>
                <dd className="font-display text-3xl text-gray-900 md:text-4xl">{stat.value}</dd>
                <dt className="mt-1 text-[13px] text-gray-600">{stat.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── Featured properties ─────────────────────────────────────────────── */}
      <section id="featured-plots" className="py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="pp-eyebrow">Featured Plots &amp; Land</p>
              <h2 className="pp-section-title mt-3">100% Verified Plots in Varanasi</h2>
              <p className="mt-3 text-gray-600">
                Explore handpicked, document-checked plots and land listings across prime locations in Varanasi.
              </p>
            </div>
            <Link href="/residential-plot-in-varanasi" className="pp-btn-outline shrink-0 self-start md:self-auto">
              View all plots <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Server-rendered static property listings with direct WhatsApp connect */}
          <StaticPropertyList
            properties={featuredProperties}
            localityName="Featured Verified Plots in Varanasi"
            showHeader={false}
          />
        </div>
      </section>

      {/* ── Browse by budget and locality ───────────────────────────────────── */}
      <section className="border-y border-gray-200 bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto grid gap-14 lg:grid-cols-2">
          <div>
            <p className="pp-eyebrow">Browse by Budget</p>
            <h2 className="mt-3 text-2xl text-gray-900 md:text-3xl">Plots in Varanasi by price</h2>
            <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
              {budgetLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block text-[15px] font-semibold text-gray-900 group-hover:text-green-700">Plots {item.label}</span>
                      <span className="mt-0.5 block text-[13px] text-gray-500">{item.note}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 group-hover:text-green-700" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="pp-eyebrow">Browse by Locality</p>
            <h2 className="mt-3 text-2xl text-gray-900 md:text-3xl">Popular areas in Varanasi</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {localityLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3.5 transition-colors hover:border-green-600"
                  >
                    <span className="flex items-center gap-2 text-[15px] font-semibold text-gray-900">
                      <MapPin className="h-4 w-4 text-green-600" /> {item.name}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-green-700" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/varanasi-property-verification" className="pp-link mt-5 inline-block text-sm">
              See all 240+ localities
            </Link>
          </div>
        </div>
      </section>

      {/* ── Free tools and guides ───────────────────────────────────────────── */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto">
          <div className="max-w-2xl">
            <p className="pp-eyebrow">Free Tools &amp; Guides</p>
            <h2 className="pp-section-title mt-3">Check before you buy</h2>
            <p className="mt-3 text-gray-600">
              Circle rates, registry cost, VDA approval and the papers to ask for, all in one place.
            </p>
          </div>
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-3">
            {buyerTools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group flex items-start gap-4 bg-white p-6 transition-colors hover:bg-gray-50">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
                  <tool.icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="flex items-center gap-1.5 text-[15px] font-semibold text-gray-900 group-hover:text-green-700">
                    {tool.title} <ArrowUpRight className="h-3.5 w-3.5 text-gray-400 group-hover:text-green-700" />
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-gray-600">{tool.text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Buyer Lead Form - Allows new buyers to submit requirements directly into DB */}
      <BuyerLeadForm localityName="Varanasi" />

      {/* ── For agents: short pointer, the full pitch lives on /for-agents ──── */}
      <section className="bg-gray-900 py-14 text-white md:py-16">
        <div className="container mx-auto flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="pp-eyebrow-light">For Agents &amp; Property Owners</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-4xl md:leading-tight">
              Verify Properties. <span className="text-green-400">Build Trust.</span> Close Faster.
            </h2>
            <p className="mt-4 leading-relaxed text-gray-300">
              Give your property listings the <span className="font-semibold text-green-400">green verified badge</span>.
              Upload documents, generate QR codes, and let buyers verify authenticity instantly.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/for-agents" className="pp-btn-primary">
              Plans &amp; how it works <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/agent/login" className="pp-btn border border-white/30 text-white hover:bg-white hover:text-gray-900">
              Agent Login
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
