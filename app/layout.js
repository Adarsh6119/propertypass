import Script from 'next/script'
import './globals.css'

export const metadata = {
  metadataBase: new URL('https://propertypass.in'),
  title: 'PropertyPass Varanasi - Verified Real Estate',
  description: 'Trusted property verification for Varanasi real estate agents and buyers',
  verification: {
    google: 'n-H6FOfw1_ULlkVcZQb5J5v42Nr3BrNjF6ZeGncsILo',
  },
  other: {
    'google-site-verification': 'n-H6FOfw1_ULlkVcZQb5J5v42Nr3BrNjF6ZeGncsILo',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
      <body className="bg-gray-50 min-h-screen">
        {children}
      </body>
    </html>
  )
}
