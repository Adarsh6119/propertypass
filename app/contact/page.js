import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BuyerLeadForm from '@/app/components/BuyerLeadForm';
import { Phone, MessageCircle, Mail, Clock, MapPin } from 'lucide-react';

const pageUrl = 'https://propertypass.in/contact';

export const metadata = {
  title: 'Contact PropertyPass — Phone, WhatsApp & Email | Varanasi',
  description: 'Contact PropertyPass in Varanasi for plot verification help: call or WhatsApp +91 84005 65666, or email helppropertypass@gmail.com. Monday to Saturday, 9 am to 6 pm.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Contact PropertyPass',
    description: 'Call, WhatsApp or email the PropertyPass team in Varanasi.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: pageUrl,
  name: 'Contact PropertyPass',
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
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+918400565666',
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['Hindi', 'English'],
    },
  },
};

const channels = [
  { icon: Phone, label: 'Call', value: '+91 84005 65666', href: 'tel:+918400565666' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+91 84005 65666', href: 'https://wa.me/918400565666' },
  { icon: Mail, label: 'Email', value: 'helppropertypass@gmail.com', href: 'mailto:helppropertypass@gmail.com' },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }} />
      <Navbar />
      <main className="min-h-screen bg-gray-50/50 py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 lg:p-12 space-y-10">

            <header className="border-b border-gray-100 pb-8 space-y-4">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">Contact PropertyPass</h1>
              <p className="text-gray-600 text-lg leading-relaxed">
                Want a plot checked before you pay, or have a question about a VDA scheme, circle rate or registry cost in
                Varanasi? Reach us on any of these.
              </p>
            </header>

            <section className="grid sm:grid-cols-3 gap-4">
              {channels.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="p-5 rounded-2xl border border-gray-100 bg-gray-50/60 hover:border-green-300 transition-colors space-y-2 block"
                >
                  <Icon className="h-6 w-6 text-green-600" />
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-500">{label}</p>
                  <p className="font-semibold text-gray-900 break-words">{value}</p>
                </a>
              ))}
            </section>

            <section className="grid sm:grid-cols-2 gap-4 text-gray-600">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                <p><span className="font-semibold text-gray-900">Hours:</span> Monday to Saturday, 9 am to 6 pm</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                <p><span className="font-semibold text-gray-900">Based in:</span> Varanasi, Uttar Pradesh 221001</p>
              </div>
            </section>

            <section className="space-y-3 text-gray-600">
              <h2 className="text-xl font-bold text-gray-900">Complaints and privacy requests</h2>
              <p className="leading-relaxed">
                For a complaint about a listing, or a request about your personal data, write to our Grievance Officer,
                Arjun Singh, at <a href="mailto:helppropertypass@gmail.com" className="text-green-700 font-semibold underline">helppropertypass@gmail.com</a>.
                We respond to valid requests within 7 days. See the <Link href="/privacy" className="text-green-700 font-semibold underline">Privacy Policy</Link> for details.
              </p>
            </section>

          </div>
        </div>
        <BuyerLeadForm localityName="Varanasi" />
      </main>
      <Footer />
    </>
  );
}
