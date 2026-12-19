// This page is a client component, so its metadata lives in this layout.
const pageUrl = 'https://propertypass.in/guides/registry-cost-varanasi'

export const metadata = {
  title: 'Registry Cost Calculator Varanasi 2026 — Stamp Duty, Registration Fee & Total Charges | PropertyPass',
  description: 'Calculate the total plot registry cost in Varanasi for 2026: stamp duty for male, female and joint buyers, registration fee and other charges, with area-wise examples.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Varanasi Registry Cost Calculator 2026',
    description: 'Calculate the total plot registry cost in Varanasi for 2026: stamp duty for male, female and joint buyers, registration fee and other charges, with area-wise examples.',
    url: pageUrl,
    siteName: 'PropertyPass',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
}

export default function RegistryCostLayout({ children }) {
  return children
}
