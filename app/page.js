import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  CheckCircle2, Shield, QrCode, FileText, Building2, Users, ArrowRight,
  Star, Play, Smartphone, FileCheck, BadgeCheck, Clock, TrendingUp, Award,
  IndianRupee, Zap, Eye, Printer, MapPin
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HomeAuthSection from '@/components/HomeAuthSection'
import AuthRedirect from '@/components/AuthRedirect'
import InteractiveFeatures from '@/components/InteractiveFeatures'
import { ScrollToAuthButton, ScrollToHowItWorksButton } from '@/components/ScrollButtons'
import StaticPropertyList from '@/app/components/StaticPropertyList'
import { getInitialProperties } from '@/app/data/properties-data'
import BuyerLeadForm from '@/app/components/BuyerLeadForm'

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

const reviews = [
  {
    name: 'Rajesh Sharma',
    role: 'Senior Property Consultant',
    location: 'Lanka, Varanasi',
    rating: 5,
    text: 'PropertyPass has transformed my business! Buyers trust my listings now because they can verify documents instantly. My closures increased by 40% in just 2 months.',
    properties: 28,
    image: 'https://images.pexels.com/photos/8469935/pexels-photo-8469935.jpeg'
  },
  {
    name: 'Priya Gupta',
    role: 'Real Estate Agent',
    location: 'Sigra, Varanasi',
    rating: 5,
    text: 'The QR stickers are a game-changer! I put them on all my property boards. Serious buyers contact me directly after scanning. No more time-wasters!',
    properties: 15,
    image: 'https://images.pexels.com/photos/8469936/pexels-photo-8469936.jpeg'
  },
  {
    name: 'Amit Verma',
    role: 'Property Dealer',
    location: 'Cantonment, Varanasi',
    rating: 5,
    text: 'In Varanasi\'s competitive market, PropertyPass gives me an edge. The green verified badge makes my properties stand out. Best investment for my business!',
    properties: 42,
    image: 'https://images.pexels.com/photos/7578863/pexels-photo-7578863.jpeg'
  }
]

const howItWorks = [
  {
    step: '01',
    title: 'Sign Up & Add Property',
    description: 'Create your agent account and add your property listing with basic details like location, price, and description.',
    icon: Building2
  },
  {
    step: '02',
    title: 'Upload Documents',
    description: 'Upload key documents - Sale Deed, Property Tax Receipt, Encumbrance Certificate, Khata, and RERA Registration.',
    icon: FileText
  },
  {
    step: '03',
    title: 'Get Verified Badge',
    description: 'Once 3+ documents are verified, your property gets the green "VERIFIED" badge that builds buyer trust.',
    icon: BadgeCheck
  },
  {
    step: '04',
    title: 'Print QR & Convert',
    description: 'Print A4 QR stickers, paste on property. Buyers scan, verify, and contact you directly via WhatsApp!',
    icon: QrCode
  }
]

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

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-50 via-white to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-green-100 text-green-700 px-4 py-2">
                🏆 #1 Property Verification Platform in Varanasi
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Verify Properties.
                <span className="block text-green-600">Build Trust.</span>
                <span className="block text-gray-700">Close Faster.</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Give your property listings the <span className="text-green-600 font-semibold">green verified badge</span>.
                Upload documents, generate QR codes, and let buyers verify authenticity instantly.
                Join 150+ agents already closing deals faster in Varanasi.
              </p>
              <div className="flex flex-wrap gap-4">
                <ScrollToAuthButton className="bg-green-600 hover:bg-green-700 h-14 px-8 text-lg">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-5 w-5" />
                </ScrollToAuthButton>
                <ScrollToHowItWorksButton />
              </div>
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white flex items-center justify-center text-white text-xs font-bold">
                      {['RS', 'PG', 'AV', 'SK'][i - 1]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                    <span className="ml-2 font-semibold">4.9/5</span>
                  </div>
                  <p className="text-sm text-gray-500">from 150+ happy agents</p>
                </div>
              </div>
            </div>

            {/* Hero Image/Visual */}
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-6 border">
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-4 relative">
                  <Image
                    src="https://images.pexels.com/photos/8469931/pexels-photo-8469931.jpeg"
                    alt="Property Verification in Varanasi — PropertyPass verified listing with green badge"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900">3BHK Premium Apartment</h3>
                    <p className="text-gray-500 text-sm flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> Lanka, Varanasi
                    </p>
                  </div>
                  <Badge className="bg-green-500 text-white animate-pulse">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    VERIFIED
                  </Badge>
                </div>
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 z-20 animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <QrCode className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">QR Scan</p>
                    <p className="text-xs text-green-600">Instant Verify!</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <FileCheck className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">5/5 Docs</p>
                    <p className="text-xs text-blue-600">All Verified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-green-600">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="h-8 w-8 text-green-200 mx-auto mb-2" />
                <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                <div className="text-green-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Badge className="bg-red-100 text-red-700 mb-4">The Problem</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Property Fraud is Real. Trust is Broken.
            </h2>
            <p className="text-xl text-gray-600">
              In Varanasi alone, property disputes account for 65% of civil cases.
              Buyers are skeptical, and genuine agents lose deals to fraud concerns.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '😰', title: 'Buyer Skepticism', desc: 'Buyers hesitate to trust property listings without verification' },
              { icon: '📄', title: 'Document Chaos', desc: 'No easy way to showcase legal documents to potential buyers' },
              { icon: '⏰', title: 'Slow Closures', desc: 'Deals take months due to trust issues and verification delays' }
            ].map((item, i) => (
              <Card key={i} className="text-center border-2 border-red-100 bg-white">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Solution/Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 mb-4">The Solution</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              PropertyPass Makes Trust Visible
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Upload documents, get verified, share QR codes. It's that simple.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <InteractiveFeatures />

            <div className="relative">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl p-8">
                <Image
                  src="https://images.pexels.com/photos/7103150/pexels-photo-7103150.jpeg"
                  alt="Property Verification Process — Upload documents and get verified"
                  width={800}
                  height={600}
                  className="rounded-2xl shadow-xl w-full h-auto"
                />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Trust Score</p>
                    <p className="text-2xl font-bold text-green-600">98%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties Section (Hardcoded Static Plots with WhatsApp) */}
      <section id="featured-plots" className="py-16 bg-slate-900 text-white border-t border-b border-slate-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge className="bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-3 px-3 py-1 font-semibold text-xs uppercase tracking-wider">
              ⭐ Featured Plots & Land
            </Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">
              100% Verified Plots in Varanasi
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
              Explore handpicked, document-checked plots and land listings across prime locations in Varanasi.
            </p>
          </div>

          {/* Server-rendered static property listings with direct WhatsApp connect */}
          <StaticPropertyList properties={featuredProperties} localityName="Featured Verified Plots in Varanasi" />
        </div>
      </section>

      {/* Buyer Lead Form - Allows new buyers to submit requirements directly into DB */}
      <BuyerLeadForm localityName="Varanasi" />

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-500 text-white mb-4">How It Works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Four Simple Steps to Verified Success
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              From signup to your first verified property in under 10 minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-extrabold text-green-400/50 absolute -top-4 left-0 select-none" aria-hidden="true">{item.step}</div>
                <div className="pt-8">
                  <div className="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-4">
                    <item.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.description}</p>
                </div>
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="h-8 w-8 text-green-500/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-green-100 text-green-700 mb-4">Agent Reviews</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Varanasi's Top Agents
            </h2>
            <p className="text-xl text-gray-600">
              See what our verified agents have to say
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <Card key={i} className="bg-white border-0 shadow-xl hover:shadow-2xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(review.rating)].map((_, j) => (
                      <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 relative flex-shrink-0">
                        <Image
                          src={review.image}
                          alt={review.name}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                        <p className="text-xs text-gray-500">{review.role}</p>
                        <p className="text-xs text-green-600 flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {review.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right bg-green-50 px-3 py-1.5 rounded-xl flex-shrink-0">
                      <p className="text-base font-bold text-green-700">{review.properties}</p>
                      <p className="text-[10px] font-semibold text-green-600 uppercase">Plots</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <Badge className="bg-green-100 text-green-700 mb-4">Pricing Plans</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Verified Plots. Trusted Deals. Faster Closures.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the plan that matches your business size.
            </p>
          </div>

          {/* Launch Special Banner */}
          <div className="max-w-3xl mx-auto mb-12">
            <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300 rounded-2xl p-5 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400"></div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <span className="text-2xl">🚀</span>
                <span className="font-bold text-amber-800 text-lg">Launch Special (First 50 Agents Only)</span>
              </div>
              <p className="text-amber-700 font-medium">
                → Pehle <span className="font-bold">2 plots FREE</span> + Pehle 3 months <span className="font-bold">₹499/month</span> only!
              </p>
            </div>
          </div>

          {/* Annual Toggle Note */}
          <div className="text-center mb-10">
            <Badge className="bg-emerald-100 text-emerald-700 text-sm px-4 py-1.5">💰 Save 25% with Annual Plans</Badge>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter Plan */}
            <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl text-gray-900">Starter</CardTitle>
                <div className="flex items-end justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-gray-900">₹599</span>
                  <span className="text-gray-500 mb-2">/month</span>
                </div>
                <CardDescription className="text-green-600 font-medium">First Plot Verification FREE</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    { text: 'Additional Plot Verification: ₹1,399', highlight: false },
                    { text: 'Unlimited Verified Plots', highlight: false },
                    { text: 'QR Code + Document Hosting', highlight: false },
                    { text: 'Basic Buyer Leads & Analytics', highlight: false },
                    { text: 'Email Support', highlight: false },
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center mb-1">Best For</p>
                  <p className="text-sm text-gray-700 text-center font-medium">New agents • 1–3 plots</p>
                </div>
                <ScrollToAuthButton className="w-full mt-6 h-12 text-base bg-gray-900 hover:bg-gray-800">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </ScrollToAuthButton>
              </CardContent>
            </Card>

            {/* Growth Plan - Most Popular */}
            <Card className="border-2 border-green-500 shadow-2xl hover:shadow-3xl transition-shadow relative overflow-hidden scale-[1.03]">
              <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                MOST POPULAR
              </div>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl text-gray-900">Growth</CardTitle>
                <div className="flex items-end justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-gray-900">₹999</span>
                  <span className="text-gray-500 mb-2">/month</span>
                </div>
                <CardDescription className="text-green-600 font-medium">First Plot Verification FREE</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    { text: 'Additional Plot Verification: ₹1,099', highlight: false },
                    { text: 'Unlimited Verified Plots', highlight: false },
                    { text: 'QR Code + Document Hosting', highlight: false },
                    { text: 'Advanced Buyer Leads & Analytics', highlight: true },
                    { text: 'WhatsApp + Call Support', highlight: true },
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${feature.highlight ? 'text-green-600' : 'text-green-500'}`} />
                      <span className={`text-sm ${feature.highlight ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-green-100">
                  <p className="text-xs text-gray-500 text-center mb-1">Best For</p>
                  <p className="text-sm text-gray-700 text-center font-medium">Active agents • 4–12 plots</p>
                </div>
                <ScrollToAuthButton className="w-full mt-6 h-12 text-base bg-green-600 hover:bg-green-700">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </ScrollToAuthButton>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="border-2 border-gray-200 shadow-lg hover:shadow-xl transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg">
                BEST VALUE
              </div>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl text-gray-900">Pro</CardTitle>
                <div className="flex items-end justify-center gap-1 mt-4">
                  <span className="text-5xl font-bold text-gray-900">₹1,799</span>
                  <span className="text-gray-500 mb-2">/month</span>
                </div>
                <CardDescription className="text-green-600 font-medium">First Plot Verification FREE</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {[
                    { text: 'Additional Plot Verification: ₹899', highlight: false },
                    { text: 'Unlimited Verified Plots', highlight: false },
                    { text: 'QR Code + Document Hosting', highlight: false },
                    { text: 'Premium Buyer Leads & Analytics', highlight: true },
                    { text: 'Dedicated Manager Support', highlight: true },
                  ].map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`h-5 w-5 flex-shrink-0 mt-0.5 ${feature.highlight ? 'text-purple-600' : 'text-green-500'}`} />
                      <span className={`text-sm ${feature.highlight ? 'text-gray-900 font-medium' : 'text-gray-700'}`}>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-500 text-center mb-1">Best For</p>
                  <p className="text-sm text-gray-700 text-center font-medium">Big agents & teams • 15+ plots</p>
                </div>
                <ScrollToAuthButton className="w-full mt-6 h-12 text-base bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </ScrollToAuthButton>
              </CardContent>
            </Card>
          </div>

          {/* Why Agents Love Property Pass */}
          <div className="max-w-3xl mx-auto mt-16">
            <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Why Agents Love Property Pass</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: '✅', text: 'Har plot ek baar verify = Lifetime listed (jab tak subscription active hai)' },
                { icon: '🤝', text: 'Trust built before buyer meets you' },
                { icon: '⚡', text: '70–80% faster closures' },
                { icon: '📄', text: 'Zero document tension' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-green-50 rounded-xl p-4">
                  <span className="text-xl flex-shrink-0">{item.icon}</span>
                  <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Auth Section — Client Component */}
      <HomeAuthSection />

      {/* CTA Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Your First Verified Property?
          </h2>
          <p className="text-gray-400 mb-8">
            Join PropertyPass today. No credit card required for 7-day trial.
          </p>
          <ScrollToAuthButton className="bg-green-500 hover:bg-green-600 h-14 px-8 text-lg">
            Get Started Free
            <ArrowRight className="ml-2 h-5 w-5" />
          </ScrollToAuthButton>
        </div>
      </section>

      <Footer />
    </div>
  )
}
