import Script from 'next/script'
import './globals.css'
import WhatsAppClickLogger from '@/components/WhatsAppClickLogger'

// Self-hosted at build time (no request to Google from the visitor's browser).

export const metadata = {
  metadataBase: new URL('https://propertypass.in'),
  title: 'Plot Verification in Varanasi | RERA & VDA Approved Property Check — PropertyPass',
  description: 'Free plot verification in Varanasi ✅ Check VDA approval, RERA status, circle rate & land records online. 500+ plots verified. Protect your investment with PropertyPass — Varanasi\'s #1 property verification service.',
  verification: {
    google: 'n-H6FOfw1_ULlkVcZQb5J5v42Nr3BrNjF6ZeGncsILo',
  },
  openGraph: {
    title: 'Plot Verification Varanasi | PropertyPass',
    description: 'Varanasi\'s most trusted property verification service. Check VDA approval, RERA status, circle rate & land records. 500+ plots verified. First check FREE.',
    url: 'https://propertypass.in',
    siteName: 'PropertyPass',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PropertyPass — Plot Verification in Varanasi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plot Verification Varanasi | PropertyPass',
    description: 'Varanasi\'s most trusted property verification service. 500+ plots verified. First check FREE.',
    images: ['/og-image.jpg'],
  },
  // No canonical here on purpose: Next.js passes layout metadata down to every
  // page that does not set its own, which pointed 240+ pages at the homepage.
  // Each page sets its own canonical (the homepage does so in app/page.js).
}

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-B6C01CS0M9"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-B6C01CS0M9');
          `}
        </Script>
      </head>
      <body className="bg-white min-h-screen">
        {children}
        {/* Logs a lead in the admin panel for every WhatsApp link clicked, on any page. */}
        <WhatsAppClickLogger />
      </body>
    </html>
  )
}
