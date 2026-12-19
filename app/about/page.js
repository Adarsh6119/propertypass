import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, FileCheck, MapPin, Scale, Phone, MessageCircle } from 'lucide-react';

const pageUrl = 'https://propertypass.in/about';

export const metadata = {
  title: 'About PropertyPass — Property Verification Service in Varanasi',
  description: 'PropertyPass is a Varanasi-based property verification platform. We check sale deeds, khatauni, encumbrance, VDA approval and RERA status so buyers know what they are buying.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'About PropertyPass',
    description: 'Varanasi-based property verification platform: what we check, how we work and what a "Verified" badge does and does not mean.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: pageUrl,
  name: 'About PropertyPass',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'PropertyPass',
    url: 'https://propertypass.in',
    telephone: '+918400565666',
    email: 'helppropertypass@gmail.com',
    image: 'https://propertypass.in/og-image.jpg',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Varanasi',
      addressRegion: 'Uttar Pradesh',
      postalCode: '221001',
      addressCountry: 'IN',
    },
    areaServed: { '@type': 'City', name: 'Varanasi' },
  },
};

const checks = [
  { icon: FileCheck, title: 'Ownership papers', text: 'Sale deed (bainama) chain and the latest khatauni on UP Bhulekh, to confirm who actually owns the land.' },
  { icon: Scale, title: 'Loans and disputes', text: 'Encumbrance record from the Sub-Registrar office, to see whether the plot is mortgaged or under a claim.' },
  { icon: Shield, title: 'VDA and RERA status', text: 'Whether the layout is approved by Varanasi Development Authority and, where it applies, registered with UP-RERA.' },
  { icon: MapPin, title: 'Circle rate and registry cost', text: 'The government rate for the locality, so you know the stamp duty and registration fee before you commit.' },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <Navbar />
      <main className="min-h-screen bg-gray-50/50 py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 space-y-12">

            <header className="border-b border-gray-100 pb-8 space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">About PropertyPass</h1>
              <p className="text-gray-600 text-lg leading-relaxed">
                PropertyPass is a property verification platform based in Varanasi, Uttar Pradesh. We help people who are
                buying a plot, house or flat in Varanasi check the paperwork before they pay, and we publish free guides and
                tools on VDA schemes, circle rates and registry costs.
              </p>
            </header>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">Why we exist</h2>
              <p className="text-gray-600 leading-relaxed">
                Around Varanasi, plots are sometimes sold on plotting maps that were never approved, on agricultural
                land that was never converted, or by someone who is not the recorded owner. Buyers often find out only
                after the registry. The records that would have warned them — khatauni, encumbrance, the VDA layout
                list — are public, but scattered across offices and portals. PropertyPass puts those checks in one place.
              </p>
            </section>

            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900">What we check</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {checks.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="p-5 rounded-2xl border border-gray-100 bg-gray-50/60 space-y-2">
                    <Icon className="h-6 w-6 text-green-600" />
                    <h3 className="font-bold text-gray-900">{title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">What a &quot;Verified&quot; badge means</h2>
              <p className="text-gray-600 leading-relaxed">
                A listing marked Verified on PropertyPass means we have completed a procedural check of the documents the
                agent or owner uploaded. It is not a certificate of legal title, not a guarantee that the property is free
                of every claim, and not a replacement for advice from your own lawyer. PropertyPass is an intermediary:
                we do not own, sell or broker the properties listed here. The full position is set out in
                our <Link href="/terms" className="text-green-700 font-semibold underline">Terms &amp; Conditions</Link>.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-900">Free tools and guides</h2>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li><Link href="/guides/circle-rate-varanasi-2026" className="text-green-700 font-semibold underline">Varanasi circle rate guide</Link> and the <Link href="/tools/circle-rate-finder" className="text-green-700 font-semibold underline">area-wise circle rate finder</Link></li>
                <li><Link href="/tools/stamp-duty-calculator" className="text-green-700 font-semibold underline">Stamp duty and registration charges calculator</Link></li>
                <li><Link href="/tools/document-checklist" className="text-green-700 font-semibold underline">Document checklist before buying a plot</Link></li>
                <li><Link href="/vda-approved-hub" className="text-green-700 font-semibold underline">VDA approved properties hub</Link> and the <Link href="/blog" className="text-green-700 font-semibold underline">blog on VDA schemes</Link></li>
              </ul>
            </section>

            <section className="rounded-2xl bg-green-50/60 border border-green-100 p-6 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Talk to us</h2>
              <p className="text-gray-600">Monday to Saturday, 9 am to 6 pm.</p>
              <div className="flex flex-wrap gap-3">
                <a href="tel:+918400565666" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700">
                  <Phone className="h-4 w-4" /> +91 84005 65666
                </a>
                <a href="https://wa.me/918400565666" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-green-600 text-green-700 font-semibold hover:bg-green-50">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <Link href="/contact" className="inline-flex items-center px-5 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50">
                  All contact details
                </Link>
              </div>
            </section>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
