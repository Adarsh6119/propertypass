import Image from 'next/image'
import {
  CheckCircle2, QrCode, FileText, Building2, ArrowRight,
  Star, FileCheck, BadgeCheck, Clock, Zap, MapPin, UserX, Files, Handshake
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HomeAuthSection from '@/components/HomeAuthSection'
import InteractiveFeatures from '@/components/InteractiveFeatures'
import { ScrollToAuthButton, ScrollToHowItWorksButton } from '@/components/ScrollButtons'

// The agent-facing pitch, pricing and sign-up. It used to sit on the homepage
// below the listings; the homepage is now for buyers and links here.

const pageUrl = 'https://propertypass.in/for-agents'

export const metadata = {
  title: 'For Agents — Get Your Listings Verified in Varanasi | PropertyPass',
  description: 'Property agents and owners in Varanasi: upload documents, get the green PropertyPass Verified badge, print QR stickers and receive buyer leads. Plans from ₹599/month, first plot verification free.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'PropertyPass for Agents — Verified Listings in Varanasi',
    description: 'Get the green verified badge on your listings, QR codes for site boards and direct buyer leads.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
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

const problems = [
  { icon: UserX, title: 'Buyer Skepticism', desc: 'Buyers hesitate to trust property listings without verification' },
  { icon: Files, title: 'Document Chaos', desc: 'No easy way to showcase legal documents to potential buyers' },
  { icon: Clock, title: 'Slow Closures', desc: 'Deals take months due to trust issues and verification delays' },
]

const agentBenefits = [
  { icon: CheckCircle2, text: 'Har plot ek baar verify = Lifetime listed (jab tak subscription active hai)' },
  { icon: Handshake, text: 'Trust built before buyer meets you' },
  { icon: Zap, text: '70–80% faster closures' },
  { icon: FileCheck, text: 'Zero document tension' },
]

const plans = [
  {
    name: 'Starter', price: '₹599', extra: 'Additional Plot Verification: ₹1,399',
    leads: 'Basic Buyer Leads & Analytics', support: 'Email Support',
    bestFor: 'New agents • 1–3 plots', tag: null, featured: false,
  },
  {
    name: 'Growth', price: '₹999', extra: 'Additional Plot Verification: ₹1,099',
    leads: 'Advanced Buyer Leads & Analytics', support: 'WhatsApp + Call Support',
    bestFor: 'Active agents • 4–12 plots', tag: 'MOST POPULAR', featured: true,
  },
  {
    name: 'Pro', price: '₹1,799', extra: 'Additional Plot Verification: ₹899',
    leads: 'Premium Buyer Leads & Analytics', support: 'Dedicated Manager Support',
    bestFor: 'Big agents & teams • 15+ plots', tag: 'BEST VALUE', featured: false,
  },
]

export default function ForAgentsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <section className="bg-gray-900 pb-16 pt-[calc(68px+4rem)] text-white md:pb-24 md:pt-[calc(68px+6rem)]">
        <div className="container mx-auto grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="pp-eyebrow-light">For Agents &amp; Property Owners</p>
            <h1 className="mt-4 text-4xl leading-[1.1] md:text-5xl md:leading-[1.1]">
              Verify Properties. <span className="text-green-400">Build Trust.</span> Close Faster.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300">
              Give your property listings the <span className="font-semibold text-green-400">green verified badge</span>.
              Upload documents, generate QR codes, and let buyers verify authenticity instantly.
              Join 150+ agents already closing deals faster in Varanasi.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ScrollToAuthButton className="h-12 rounded-xl bg-green-600 px-6 text-sm font-semibold hover:bg-green-500">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </ScrollToAuthButton>
              <ScrollToHowItWorksButton />
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
              <span className="ml-2 text-sm font-semibold">4.9/5</span>
            </div>
            <p className="mt-1 text-sm text-gray-400">from 150+ happy agents</p>
            <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
              {[
                { icon: FileCheck, title: '5/5 Docs', text: 'All Verified' },
                { icon: QrCode, title: 'QR Scan', text: 'Instant Verify' },
                { icon: BadgeCheck, title: 'Verified badge', text: 'Shown on every listing' },
              ].map((item) => (
                <li key={item.title} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-600/20 text-green-400">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{item.title}</span>
                    <span className="block text-[13px] text-gray-400">{item.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="border-b border-gray-200 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="pp-eyebrow">The Problem</p>
            <h2 className="pp-section-title mt-3">
              Property Fraud is Real. Trust is Broken.
            </h2>
            <p className="pp-lede mt-4">
              In Varanasi alone, property disputes account for 65% of civil cases.
              Buyers are skeptical, and genuine agents lose deals to fraud concerns.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 md:grid-cols-3">
            {problems.map((item, i) => (
              <div key={i} className="bg-white p-7">
                <item.icon className="h-6 w-6 text-green-700" />
                <h3 className="mt-4 text-[17px] font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution/Features Section */}
      <section id="features" className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="pp-eyebrow">The Solution</p>
            <h2 className="pp-section-title mt-3">
              PropertyPass Makes Trust Visible
            </h2>
            <p className="pp-lede mt-4">
              Upload documents, get verified, share QR codes. It's that simple.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <InteractiveFeatures />

            <figure className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <Image
                src="https://images.pexels.com/photos/7103150/pexels-photo-7103150.jpeg"
                alt="Property Verification Process — Upload documents and get verified"
                width={800}
                height={600}
                className="h-auto w-full"
              />
              <figcaption className="flex items-center justify-between gap-4 border-t border-gray-200 px-6 py-4">
                <span className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle2 className="h-5 w-5 text-green-600" /> Trust Score
                </span>
                <span className="font-display text-2xl text-green-700">98%</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-gray-900 py-16 text-white md:py-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="pp-eyebrow-light">How It Works</p>
            <h2 className="mt-3 text-3xl md:text-[2.5rem]">
              Four Simple Steps to Verified Success
            </h2>
            <p className="mt-4 text-lg text-gray-400">
              From signup to your first verified property in under 10 minutes
            </p>
          </div>

          <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((item, i) => (
              <li key={i} className="bg-gray-900 p-7">
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl text-green-400" aria-hidden="true">{item.step}</span>
                  <item.icon className="h-6 w-6 text-gray-500" />
                </div>
                <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="pp-eyebrow">Agent Reviews</p>
            <h2 className="pp-section-title mt-3">
              Trusted by Varanasi's Top Agents
            </h2>
            <p className="pp-lede mt-4">
              See what our verified agents have to say
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((review, i) => (
              <figure key={i} className="flex flex-col rounded-2xl border border-gray-200 bg-white p-7">
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 font-display text-[1.15rem] leading-relaxed text-gray-800">
                  "{review.text}"
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-gray-100 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
                      <Image
                        src={review.image}
                        alt={review.name}
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                      <p className="text-xs text-gray-500">{review.role}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-green-700">
                        <MapPin className="h-3 w-3" /> {review.location}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-display text-xl text-gray-900">{review.properties}</p>
                    <p className="text-[10px] font-medium uppercase text-gray-500">Plots</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="border-t border-gray-200 bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto">
          <div className="mx-auto mb-8 max-w-2xl text-center">
            <p className="pp-eyebrow">Pricing Plans</p>
            <h2 className="pp-section-title mt-3">
              Verified Plots. Trusted Deals. Faster Closures.
            </h2>
            <p className="pp-lede mt-4">
              Choose the plan that matches your business size.
            </p>
          </div>

          {/* Launch Special Banner */}
          <div className="mx-auto mb-10 max-w-3xl rounded-2xl border border-amber-300 bg-amber-50 px-6 py-5 text-center">
            <p className="text-[15px] font-semibold text-amber-900">Launch Special (First 50 Agents Only)</p>
            <p className="mt-1 text-sm text-amber-800">
              Pehle <span className="font-bold">2 plots FREE</span> + Pehle 3 months <span className="font-bold">₹499/month</span> only!
            </p>
            <p className="mt-2 text-xs font-medium text-amber-700">Save 25% with Annual Plans</p>
          </div>

          {/* Pricing Cards */}
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border bg-white p-7 ${plan.featured ? 'border-green-600 shadow-xl' : 'border-gray-200'}`}
              >
                {plan.tag && (
                  <span className={`absolute -top-3 left-7 rounded-full px-3 py-1 text-[10px] font-semibold uppercase text-white ${plan.featured ? 'bg-green-600' : 'bg-gray-900'}`}>
                    {plan.tag}
                  </span>
                )}
                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                <p className="mt-4 flex items-end gap-1">
                  <span className="font-display text-5xl leading-none text-gray-900">{plan.price}</span>
                  <span className="mb-1 text-sm text-gray-500">/month</span>
                </p>
                <p className="mt-3 text-sm font-medium text-green-700">First Plot Verification FREE</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-gray-100 pt-6">
                  {[plan.extra, 'Unlimited Verified Plots', 'QR Code + Document Hosting', plan.leads, plan.support].map((text) => (
                    <li key={text} className="flex items-start gap-3 text-sm text-gray-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      {text}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-t border-gray-100 pt-4 text-xs text-gray-500">
                  Best For <span className="ml-1 font-medium text-gray-800">{plan.bestFor}</span>
                </p>
                <ScrollToAuthButton className={`mt-5 h-12 w-full rounded-xl text-sm font-semibold ${plan.featured ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-900 hover:bg-gray-800'}`}>
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </ScrollToAuthButton>
              </div>
            ))}
          </div>

          {/* Why Agents Love Property Pass */}
          <div className="mx-auto mt-16 max-w-3xl">
            <h3 className="text-center font-display text-2xl font-medium text-gray-900">Why Agents Love Property Pass</h3>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {agentBenefits.map((item, i) => (
                <div key={i} className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4">
                  <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Auth Section — Client Component */}
      <HomeAuthSection />

      {/* CTA Section */}
      <section className="bg-gray-900 py-16">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl text-white md:text-4xl">
            Ready to Get Your First Verified Property?
          </h2>
          <p className="mt-4 text-gray-400">
            Join PropertyPass today. No credit card required for 7-day trial.
          </p>
          <ScrollToAuthButton className="mt-8 h-12 rounded-xl bg-green-600 px-7 text-sm font-semibold hover:bg-green-500">
            Get Started Free
            <ArrowRight className="ml-2 h-4 w-4" />
          </ScrollToAuthButton>
        </div>
      </section>

      <Footer />
    </div>
  )
}
